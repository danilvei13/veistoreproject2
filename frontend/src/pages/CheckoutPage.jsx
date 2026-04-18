import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login?redirect=checkout'); return; }
    setLoading(true);
    try {
      const items = cartItems.map(item => ({ productId: item.id, quantity: item.quantity, price: item.price }));
      await axios.post('http://localhost:3000/api/orders', { items });
      clearCart();
      navigate('/orders/success');
    } catch {
      setError('Ошибка при оформлении заказа. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  const emptyBox = (icon, title, linkTo, linkText) => (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div className="glass-card" style={{ padding: '2.5rem 2rem', maxWidth: '440px', width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
        <h2 style={{ color: '#e8f0f5', fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>{title}</h2>
        <Link to={linkTo} className="btn-primary" style={{ textDecoration: 'none' }}>{linkText}</Link>
      </div>
    </div>
  );

  if (cartItems.length === 0) return emptyBox('🛒', 'Корзина пуста', '/', 'Вернуться к покупкам');
  if (!user) return emptyBox('🔒', 'Требуется авторизация', '/login?redirect=checkout', 'Войти');

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 className="section-heading">Оформление заказа</h1>

      {/* Order summary */}
      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.25rem' }}>
        <h3 style={{ color: '#e8f0f5', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1rem', paddingBottom: '0.6rem', borderBottom: '1px solid rgba(22,100,192,0.2)' }}>
          Ваш заказ
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {cartItems.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px dashed rgba(22,100,192,0.15)', paddingBottom: '0.5rem' }}>
              <span style={{ color: '#9eb2c9', fontSize: '0.9rem' }}>{item.name} × {item.quantity}</span>
              <span style={{ color: '#e8f0f5', fontWeight: 600, fontSize: '0.9rem' }}>{(item.price * item.quantity).toLocaleString()} ₽</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(22,100,192,0.3)' }}>
          <span style={{ color: '#7d909e', fontSize: '0.9rem' }}>Итого</span>
          <span style={{ fontSize: '1.4rem', fontWeight: 800, background: 'linear-gradient(135deg,#6ba6ff,#3a8be8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {totalPrice.toLocaleString()} ₽
          </span>
        </div>
      </div>

      {/* Submit */}
      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '1.5rem' }}>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary"
          style={{ width: '100%', padding: '0.85rem', fontSize: '1rem', opacity: loading ? 0.6 : 1 }}
        >
          {loading ? 'Оформление...' : 'Подтвердить заказ'}
        </button>
        {error && <p style={{ color: '#6ba6ff', textAlign: 'center', marginTop: '0.75rem', fontSize: '0.85rem' }}>{error}</p>}
      </form>
    </div>
  );
};

export default CheckoutPage;