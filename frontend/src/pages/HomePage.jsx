import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { defaultProductsList } from '../data/products';

const categories = ['Все', 'Смартфоны', 'Ноутбуки', 'Планшеты', 'Аудио', 'Гаджеты'];

const cardStyle = {
  background: 'rgba(10,19,32,0.9)',
  border: '1px solid rgba(22,100,192,0.2)',
  borderRadius: '16px',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
  boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
};

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [sortOrder, setSortOrder] = useState('default');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get('http://localhost:3000/api/products');
        if (Array.isArray(response.data) && response.data.length === 0) {
          setProducts(defaultProductsList);
          return;
        }
        // merge API data with local images/descriptions/categories
        const merged = response.data.map((p, i) => ({
          ...defaultProductsList[i] || p,
          ...p,
          image: (defaultProductsList[i] || {}).image || p.image,
          category: (defaultProductsList[i] || {}).category || p.category || 'Гаджеты',
        }));
        setProducts(merged.length ? merged : defaultProductsList);
      } catch (err) {
        setProducts(defaultProductsList);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    addToCart(product);
  };

  let filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortOrder === 'asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1rem' }}>
      {/* Hero banner */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(22,100,192,0.15) 0%, rgba(5,11,20,0) 60%)',
        border: '1px solid rgba(22,100,192,0.2)',
        borderRadius: '20px',
        padding: '2.5rem 2rem',
        marginBottom: '2.5rem',
        textAlign: 'center',
      }}>
        <p style={{ color: '#3a8be8', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          Премиум электроника
        </p>
        <h1 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #e8f0f5, #3a8be8)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.75rem',
          lineHeight: 1.1,
        }}>
          Каталог VeiStore
        </h1>
        <p style={{ color: '#7d909e', maxWidth: '480px', margin: '0 auto', fontSize: '0.95rem' }}>
          Лучшие устройства по лучшим ценам — только у нас
        </p>
      </section>

      {/* Filters */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        marginBottom: '2rem',
        background: 'rgba(10,19,32,0.6)',
        padding: '1.5rem',
        borderRadius: '16px',
        border: '1px solid rgba(22,100,192,0.15)'
      }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Categories */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  background: selectedCategory === cat ? 'linear-gradient(135deg, #3a8be8, #1664c0)' : 'rgba(255,255,255,0.05)',
                  color: selectedCategory === cat ? '#fff' : '#e8f0f5',
                  border: selectedCategory === cat ? 'none' : '1px solid rgba(22,100,192,0.3)',
                  padding: '0.4rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: selectedCategory === cat ? '0 0 12px rgba(22,100,192,0.4)' : 'none',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Sort */}
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="input-dark"
              style={{ padding: '0.4rem 1rem', borderRadius: '20px', minWidth: '150px' }}
            >
              <option value="default">Сортировка</option>
              <option value="asc">Сначала дешевые</option>
              <option value="desc">Сначала дорогие</option>
            </select>

            {/* Search */}
            <div style={{ flex: '1', minWidth: '200px', maxWidth: '300px' }}>
              <input
                type="text"
                placeholder="Поиск по названию..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-dark"
              />
            </div>
          </div>

        </div>
      </section>

      {/* States */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#3a8be8', fontWeight: 600 }}>
          <p>Загрузка каталога...</p>
        </div>
      )}
      
      {error && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#ff6b7a', fontWeight: 600 }}>
          <p>{error}</p>
        </div>
      )}

      {/* Product grid */}
      {!loading && !error && filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#7d909e' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Ничего не найдено</p>
          <button onClick={() => {setSearchQuery(''); setSelectedCategory('Все'); setSortOrder('default');}} className="btn-outline">Сбросить фильтры</button>
        </div>
      ) : (
        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {filteredProducts.map(product => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              style={{
                ...cardStyle,
                textDecoration: 'none',
                transform: hoveredId === product.id ? 'translateY(-6px)' : 'translateY(0)',
                boxShadow: hoveredId === product.id
                  ? '0 16px 48px rgba(22,100,192,0.25), 0 4px 16px rgba(0,0,0,0.5)'
                  : '0 4px 20px rgba(0,0,0,0.4)',
                borderColor: hoveredId === product.id ? 'rgba(58,139,232,0.5)' : 'rgba(22,100,192,0.2)',
              }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div style={{ width: '100%', height: '200px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                    transform: hoveredId === product.id ? 'scale(1.07)' : 'scale(1)',
                  }}
                />
                {/* primary overlay gradient */}
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  height: '60px',
                  background: 'linear-gradient(to top, rgba(5,11,20,0.95), transparent)',
                }} />
              </div>

              {/* Content */}
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: '#e8f0f5',
                    lineHeight: 1.3,
                    margin: 0
                  }}>
                    {product.name}
                  </h3>
                  <span style={{ fontSize: '0.7rem', color: '#3a8be8', background: 'rgba(58,139,232,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600 }}>
                    {product.category}
                  </span>
                </div>
                <p style={{
                  fontSize: '0.82rem',
                  color: '#7d909e',
                  marginBottom: '1.25rem',
                  lineHeight: 1.5,
                  flexGrow: 1,
                }}>
                  {product.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                  <span style={{
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #6ba6ff, #3a8be8)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    {product.price.toLocaleString()} ₽
                  </span>
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="btn-primary"
                    style={{ fontSize: '0.85rem', padding: '0.45rem 1.1rem' }}
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </section>
      )}
    </main>
  );
};

export default HomePage;