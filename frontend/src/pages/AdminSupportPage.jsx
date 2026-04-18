import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const AdminSupportPage = () => {
  const { user, token } = useAuth();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [replyText, setReplyText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  const fetchUsers = async () => {
    if (!token) return;
    try {
      const res = await axios.get('http://localhost:3000/api/support/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch { setError('Ошибка загрузки пользователей'); }
  };

  const fetchMessages = async (userId) => {
    if (!token) return;
    try {
      const res = await axios.get(`http://localhost:3000/api/support/messages/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data.messages || []);
    } catch { setError('Ошибка загрузки сообщений'); }
  };

  useEffect(() => { if (user?.role === 'admin') fetchUsers(); }, [user]);

  const selectUser = (u) => { setSelectedUser(u); fetchMessages(u.id); };

  const sendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedUser) return;
    setLoading(true);
    try {
      await axios.post('http://localhost:3000/api/support/admin/reply',
        { userId: selectedUser.id, content: replyText.trim() },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReplyText('');
      await fetchMessages(selectedUser.id);
      await fetchUsers();
    } catch { setError('Ошибка отправки'); }
    finally { setLoading(false); }
  };

  const clearChat = async () => {
    if (!selectedUser) return;
    if (!window.confirm(`Удалить переписку с ${selectedUser.username}?`)) return;
    try {
      await axios.delete(`http://localhost:3000/api/support/admin/messages/${selectedUser.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages([]);
      await fetchUsers();
    } catch { setError('Не удалось удалить чат'); }
  };

  useEffect(() => {
    if (selectedUser) {
      const id = setInterval(() => fetchMessages(selectedUser.id), 4000);
      return () => clearInterval(id);
    }
  }, [selectedUser]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  if (!user || user.role !== 'admin') {
    return (
      <div style={{ padding: '2rem 1rem', color: '#6ba6ff', maxWidth: '1280px', margin: '0 auto' }}>
        Доступ запрещён
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 className="section-heading">Панель поддержки</h1>
      {error && (
        <div style={{ color: '#6ba6ff', background: 'rgba(22,100,192,0.1)', border: '1px solid rgba(22,100,192,0.3)', borderRadius: '8px', padding: '0.5rem 0.75rem', fontSize: '0.82rem', marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {/* User list */}
        <div className="glass-card" style={{ width: '260px', flexShrink: 0, overflow: 'hidden', padding: 0 }}>
          <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid rgba(22,100,192,0.2)', background: 'rgba(22,100,192,0.08)' }}>
            <h2 style={{ color: '#e8f0f5', fontWeight: 700, fontSize: '0.875rem' }}>Обращения</h2>
          </div>
          <div style={{ maxHeight: '520px', overflowY: 'auto' }}>
            {users.length === 0 && (
              <div style={{ padding: '2rem', color: '#7d909e', fontSize: '0.82rem', textAlign: 'center' }}>Нет обращений</div>
            )}
            {users.map(u => (
              <div
                key={u.id}
                onClick={() => selectUser(u)}
                style={{
                  padding: '0.75rem 1rem',
                  cursor: 'pointer',
                  borderBottom: '1px solid rgba(22,100,192,0.1)',
                  borderLeft: selectedUser?.id === u.id ? '3px solid #3a8be8' : '3px solid transparent',
                  background: selectedUser?.id === u.id ? 'rgba(22,100,192,0.12)' : 'transparent',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => { if (selectedUser?.id !== u.id) e.currentTarget.style.background = 'rgba(22,100,192,0.06)'; }}
                onMouseLeave={e => { if (selectedUser?.id !== u.id) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ color: '#e8f0f5', fontWeight: 600, fontSize: '0.875rem' }}>{u.username}</div>
                <div style={{ color: '#7d909e', fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {u.supportMessages?.[u.supportMessages.length - 1]?.content || 'Нет сообщений'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat panel */}
        <div className="glass-card" style={{ flex: 1, minWidth: '300px', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {selectedUser ? (
            <>
              {/* Chat header */}
              <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid rgba(22,100,192,0.2)', background: 'rgba(22,100,192,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ color: '#e8f0f5', fontWeight: 700, fontSize: '0.875rem' }}>Чат с {selectedUser.username}</h2>
                <button
                  onClick={clearChat}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem', color: '#7d909e', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#3a8be8'}
                  onMouseLeave={e => e.target.style.color = '#7d909e'}
                  title="Очистить чат"
                >
                  🗑️
                </button>
              </div>

              {/* Messages */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', background: 'rgba(5,11,20,0.5)', height: '420px' }}>
                {messages.length === 0 && (
                  <div style={{ color: '#7d909e', textAlign: 'center', marginTop: '6rem', fontSize: '0.85rem' }}>Нет сообщений</div>
                )}
                {messages.map(msg => (
                  <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isAdmin ? 'flex-end' : 'flex-start', marginBottom: '0.6rem' }}>
                    <div style={{
                      maxWidth: '75%', padding: '0.5rem 0.8rem', borderRadius: '12px',
                      fontSize: '0.82rem', wordBreak: 'break-word',
                      background: msg.isAdmin ? 'linear-gradient(135deg,#1664c0,#0f408b)' : 'rgba(255,255,255,0.07)',
                      color: msg.isAdmin ? '#fff' : '#9eb2c9',
                      border: msg.isAdmin ? 'none' : '1px solid rgba(255,255,255,0.08)',
                      boxShadow: msg.isAdmin ? '0 0 10px rgba(22,100,192,0.3)' : 'none',
                    }}>
                      {msg.content}
                      <div style={{ fontSize: '0.65rem', opacity: 0.6, marginTop: '0.2rem' }}>
                        {new Date(msg.createdAt).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Reply form */}
              <form onSubmit={sendReply} style={{ padding: '0.75rem 1rem', borderTop: '1px solid rgba(22,100,192,0.2)', display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                  placeholder="Ответ пользователю..."
                  className="input-dark"
                  disabled={loading}
                  style={{ flex: 1, fontSize: '0.85rem' }}
                />
                <button type="submit" disabled={loading || !replyText.trim()} className="btn-primary" style={{ fontSize: '0.82rem', padding: '0.45rem 0.9rem' }}>
                  {loading ? '...' : 'Отправить'}
                </button>
              </form>
              <div style={{ color: '#7d909e', fontSize: '0.68rem', textAlign: 'right', padding: '0.2rem 1rem 0.5rem' }}>Обновление каждые 4 сек</div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '300px', color: '#7d909e', fontSize: '0.9rem' }}>
              Выберите пользователя слева
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSupportPage;