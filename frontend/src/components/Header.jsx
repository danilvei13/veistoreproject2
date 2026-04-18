import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { user, logout } = useAuth();
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    clearCart();
    navigate('/');
  };

  return (
    <header style={{
      background: 'rgba(5,11,20,0.92)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(22,100,192,0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      boxShadow: '0 4px 32px rgba(0,0,0,0.6)'
    }}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <span style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #3a8be8, #6ba6ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em',
          }}>
            Vei
          </span>
          <span style={{
            fontSize: '1.5rem',
            fontWeight: 300,
            color: '#e8f0f5',
            letterSpacing: '0.05em',
          }}>
            Store
          </span>
        </Link>

        {/* Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/" style={{
            color: '#9eb2c9',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '0.9rem',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = '#3a8be8'}
            onMouseLeave={e => e.target.style.color = '#9eb2c9'}
          >
            Каталог
          </Link>

          <Link to="/cart" style={{
            color: '#9eb2c9',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = '#3a8be8'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#9eb2c9'; }}
          >
            Корзина
            {cartItems.length > 0 && (
              <span style={{
                background: 'linear-gradient(135deg, #3a8be8, #1664c0)',
                color: '#fff',
                fontSize: '0.7rem',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                boxShadow: '0 0 8px rgba(58,139,232,0.6)',
              }}>
                {cartItems.length}
              </span>
            )}
          </Link>

          {user && (
            <Link
              to={user.role === 'admin' ? '/admin/support' : '/support'}
              style={{
                color: '#9eb2c9',
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = '#3a8be8'}
              onMouseLeave={e => e.target.style.color = '#9eb2c9'}
            >
              Поддержка
            </Link>
          )}

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ color: '#3a8be8', fontWeight: 600, fontSize: '0.9rem' }}>
                {user.username}
              </span>
              <button
                onClick={handleLogout}
                className="btn-outline"
                style={{ padding: '0.3rem 1rem', fontSize: '0.85rem' }}
              >
                Выйти
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <Link to="/login" className="btn-outline"
                style={{ padding: '0.3rem 1rem', fontSize: '0.85rem', textDecoration: 'none' }}>
                Вход
              </Link>
              <Link to="/register" className="btn-primary"
                style={{ padding: '0.3rem 1rem', fontSize: '0.85rem', textDecoration: 'none' }}>
                Регистрация
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;