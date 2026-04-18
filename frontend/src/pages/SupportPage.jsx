import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const SupportPage = () => {
  const { user, token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);
  const intervalRef = useRef(null);

  const fetchMessages = async () => {
    if (!token) return;
    try {
      const res = await axios.get('http://localhost:3000/api/support/messages', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    if (user && token) {
      fetchMessages();
      intervalRef.current = setInterval(fetchMessages, 4000);
      return () => clearInterval(intervalRef.current);
    }
  }, [user, token]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !token) return;
    setLoading(true);
    try {
      await axios.post('http://localhost:3000/api/support/messages',
        { content: input.trim() },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setInput('');
      await fetchMessages();
    } catch { setError('Ошибка отправки'); }
    finally { setLoading(false); }
  };

  if (!user) return (
    <div style={{ padding: '2rem 1rem', maxWidth: '1280px', margin: '0 auto', color: '#7d909e' }}>
      Войдите в аккаунт для доступа к поддержке.
    </div>
  );

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 className="section-heading">Техподдержка</h1>
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        {/* Messages area */}
        <div style={{
          height: '380px', overflowY: 'auto', padding: '0.75rem',
          background: 'rgba(5,11,20,0.6)', borderRadius: '12px',
          border: '1px solid rgba(22,100,192,0.15)', marginBottom: '1rem',
        }}>
          {messages.length === 0 && (
            <div style={{ color: '#7d909e', textAlign: 'center', marginTop: '8rem', fontSize: '0.9rem' }}>
              Нет сообщений. Задайте вопрос!
            </div>
          )}
          {messages.map(msg => (
            <div key={msg.id} style={{ marginBottom: '0.75rem', textAlign: msg.isAdmin ? 'left' : 'right' }}>
              <div style={{
                display: 'inline-block', maxWidth: '80%',
                padding: '0.6rem 0.9rem', borderRadius: '12px',
                fontSize: '0.875rem', wordBreak: 'break-word',
                background: msg.isAdmin
                  ? 'rgba(255,255,255,0.07)'
                  : 'linear-gradient(135deg,#1664c0,#0f408b)',
                color: msg.isAdmin ? '#9eb2c9' : '#fff',
                border: msg.isAdmin ? '1px solid rgba(255,255,255,0.08)' : 'none',
                boxShadow: msg.isAdmin ? 'none' : '0 0 12px rgba(22,100,192,0.3)',
              }}>
                {msg.content}
                <div style={{ fontSize: '0.7rem', opacity: 0.6, marginTop: '0.25rem' }}>
                  {new Date(msg.createdAt).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={sendMessage} style={{ display: 'flex', gap: '0.75rem' }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ваш вопрос..."
            className="input-dark"
            disabled={loading}
            style={{ flex: 1 }}
          />
          <button type="submit" disabled={loading} className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
            {loading ? '...' : 'Отправить'}
          </button>
        </form>
        {error && <p style={{ color: '#6ba6ff', fontSize: '0.82rem', marginTop: '0.5rem' }}>{error}</p>}
      </div>
    </div>
  );
};

export default SupportPage;