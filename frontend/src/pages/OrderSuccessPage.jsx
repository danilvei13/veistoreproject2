import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccessPage = () => {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div className="glass-card" style={{ padding: '3rem 2rem', maxWidth: '460px', width: '100%', textAlign: 'center' }}>
        {/* Animated checkmark */}
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%',
          background: 'linear-gradient(135deg,#3a8be8,#0f408b)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1.5rem',
          boxShadow: '0 0 32px rgba(58,139,232,0.45)',
          fontSize: '2.2rem',
        }}>
          ✓
        </div>
        <h1 style={{ color: '#e8f0f5', fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.75rem' }}>
          Заказ оформлен!
        </h1>
        <p style={{ color: '#7d909e', marginBottom: '0.4rem', fontSize: '0.95rem' }}>
          Спасибо за покупку в <strong style={{ color: '#3a8be8' }}>VeiStore</strong>
        </p>
        <p style={{ color: '#7d909e', marginBottom: '2rem', fontSize: '0.875rem' }}>
          Мы уже обрабатываем ваш заказ. Следите за статусом в личном кабинете.
        </p>
        <Link to="/" className="btn-primary" style={{ textDecoration: 'none', fontSize: '0.95rem', padding: '0.7rem 2rem' }}>
          Вернуться в каталог
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;