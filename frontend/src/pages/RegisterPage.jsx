import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData.username, formData.email, formData.password);
      navigate('/login');
    } catch {
      setError('Ошибка регистрации. Возможно, пользователь уже существует.');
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
          Регистрация
          <span style={{ display: 'block', width: '40px', height: '3px', background: 'linear-gradient(90deg,#3a8be8,#1664c0)', borderRadius: '2px', margin: '0.4rem auto 0' }} />
        </h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" name="username" placeholder="Имя пользователя" value={formData.username} onChange={handleChange} required className="input-dark" />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="input-dark" />
          <input type="password" name="password" placeholder="Пароль" value={formData.password} onChange={handleChange} required className="input-dark" />
          {error && <p style={{ color: '#6ba6ff', background: 'rgba(22,100,192,0.1)', border: '1px solid rgba(22,100,192,0.3)', borderRadius: '8px', padding: '0.5rem 0.75rem', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.75rem', fontSize: '1rem' }}>Зарегистрироваться</button>
        </form>
        <p style={{ textAlign: 'center', color: '#7d909e', marginTop: '1.25rem', fontSize: '0.875rem' }}>
          Уже есть аккаунт?{' '}
          <Link to="/login" style={{ color: '#3a8be8', textDecoration: 'none', fontWeight: 600 }}>Войти</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;