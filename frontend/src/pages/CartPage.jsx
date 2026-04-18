import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const getImageSrc = (item) => {
  const urlMap = {
    1: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&q=80',
    2: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&q=80',
    3: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80',
    4: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80',
    5: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&q=80',
    6: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=200&q=80',
  };
  const id = Number(item.id);
  return urlMap[id] || item.image || 'https://via.placeholder.com/80?text=Нет+фото';
};

const boxStyle = {
  background: 'rgba(10,19,32,0.9)',
  border: '1px solid rgba(22,100,192,0.25)',
  borderRadius: '16px',
  padding: '2rem',
  maxWidth: '480px',
  margin: '0 auto',
  textAlign: 'center',
};

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();
  const { user } = useAuth();

  if (!user) {
    return (
      <div style={{ padding: '4rem 1rem', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={boxStyle}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
          <h2 style={{ color: '#e8f0f5', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Войдите в аккаунт
          </h2>
          <p style={{ color: '#7d909e', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            Чтобы просмотреть корзину и добавлять товары, пожалуйста, войдите или зарегистрируйтесь.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <Link to="/login" className="btn-primary" style={{ textDecoration: 'none' }}>Войти</Link>
            <Link to="/register" className="btn-outline" style={{ textDecoration: 'none' }}>Регистрация</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: '4rem 1rem', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={boxStyle}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
          <h2 style={{ color: '#e8f0f5', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
            Корзина пуста
          </h2>
          <Link to="/" className="btn-primary" style={{ textDecoration: 'none' }}>
            Вернуться к покупкам
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 className="section-heading">Корзина</h1>

      {/* Items */}
      <div style={{
        background: 'rgba(10,19,32,0.9)',
        border: '1px solid rgba(22,100,192,0.2)',
        borderRadius: '16px',
        overflow: 'hidden',
        marginBottom: '1.5rem',
      }}>
        {cartItems.map((item, idx) => (
          <div key={item.id} style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem 1.5rem',
            borderBottom: idx < cartItems.length - 1 ? '1px solid rgba(22,100,192,0.15)' : 'none',
          }}>
            <img
              src={getImageSrc(item)}
              alt={item.name}
              style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '10px', border: '1px solid rgba(22,100,192,0.2)' }}
            />
            <div style={{ flex: 1, minWidth: '140px' }}>
              <h3 style={{ color: '#e8f0f5', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>{item.name}</h3>
              <p style={{ color: '#7d909e', fontSize: '0.85rem' }}>{item.price.toLocaleString()} ₽</p>
            </div>

            {/* Quantity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                style={{
                  width: '32px', height: '32px',
                  background: 'rgba(22,100,192,0.15)',
                  border: '1px solid rgba(22,100,192,0.4)',
                  borderRadius: '8px',
                  color: '#e8f0f5',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.2s',
                }}
              >−</button>
              <span style={{ color: '#e8f0f5', fontWeight: 700, minWidth: '24px', textAlign: 'center' }}>
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                style={{
                  width: '32px', height: '32px',
                  background: 'rgba(22,100,192,0.15)',
                  border: '1px solid rgba(22,100,192,0.4)',
                  borderRadius: '8px',
                  color: '#e8f0f5',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.2s',
                }}
              >+</button>
            </div>

            <div style={{
              fontWeight: 800,
              fontSize: '1.05rem',
              background: 'linear-gradient(135deg, #6ba6ff, #3a8be8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              minWidth: '90px',
              textAlign: 'right',
            }}>
              {(item.price * item.quantity).toLocaleString()} ₽
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              style={{
                background: 'transparent',
                border: '1px solid rgba(22,100,192,0.5)',
                color: '#3a8be8',
                borderRadius: '8px',
                padding: '0.3rem 0.8rem',
                cursor: 'pointer',
                fontSize: '0.82rem',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.background = '#1664c0'; e.target.style.color = '#fff'; }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#3a8be8'; }}
            >
              Удалить
            </button>
          </div>
        ))}
      </div>

      {/* Total */}
      <div style={{
        background: 'rgba(10,19,32,0.9)',
        border: '1px solid rgba(22,100,192,0.25)',
        borderRadius: '16px',
        padding: '1.25rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <p style={{ color: '#7d909e', fontSize: '0.82rem', marginBottom: '0.2rem' }}>Итого</p>
          <h3 style={{
            fontSize: '1.6rem',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #6ba6ff, #3a8be8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            {totalPrice.toLocaleString()} ₽
          </h3>
        </div>
        <Link to="/checkout" className="btn-primary" style={{ textDecoration: 'none', fontSize: '0.95rem', padding: '0.65rem 1.75rem' }}>
          Оформить заказ →
        </Link>
      </div>
    </div>
  );
};

export default CartPage;