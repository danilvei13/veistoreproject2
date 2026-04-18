import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate(redirect);
    } catch {
      setError('Неверный email или пароль');
    }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div className="glass-card" style={{ padding: '2.5rem 2rem', width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '1.75rem', fontWeight: 800, background: 'linear-gradient(135deg,#3a8be8,#6ba6ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Vei</span>
          <span style={{ fontSize: '1.75rem', fontWeight: 300, color: '#e8f0f5' }}>Store</span>
        </div>
        <h1 style={{ textAlign: 'center', color: '#e8f0f5', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem' }}>
          Вход в аккаунт
          <span style={{ display: 'block', width: '40px', height: '3px', background: 'linear-gradient(90deg,#3a8be8,#1664c0)', borderRadius: '2px', margin: '0.4rem auto 0' }} />
        </h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="input-dark" />
          <input type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} required className="input-dark" />
          {error && <p style={{ color: '#6ba6ff', background: 'rgba(22,100,192,0.1)', border: '1px solid rgba(22,100,192,0.3)', borderRadius: '8px', padding: '0.5rem 0.75rem', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.75rem', fontSize: '1rem' }}>Войти</button>
        </form>
        <p style={{ textAlign: 'center', color: '#7d909e', marginTop: '1.25rem', fontSize: '0.875rem' }}>
          Нет аккаунта?{' '}
          <Link to="/register" style={{ color: '#3a8be8', textDecoration: 'none', fontWeight: 600 }}>Зарегистрироваться</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;