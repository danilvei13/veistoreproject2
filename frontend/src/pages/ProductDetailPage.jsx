import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { defaultProductsList } from '../data/products';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`http://localhost:3000/api/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        // Fallback to mock data if API fails
        const mockProduct = defaultProductsList.find(p => p.id === parseInt(id));
        if (mockProduct) {
          setProduct(mockProduct);
        } else {
          setError('Товар не найден');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    addToCart(product);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: '#e8f0f5' }}>
        <h2>Загрузка товара...</h2>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: '#e8f0f5' }}>
        <h2>{error || 'Товар не найден'}</h2>
        <Link to="/" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '1rem' }}>Вернуться в каталог</Link>
      </div>
    );
  }

  return (
    <article style={{ maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem' }}>
      <Link to="/" style={{ color: '#3a8be8', textDecoration: 'none', marginBottom: '1.5rem', display: 'inline-block' }}>
        ← Вернуться в каталог
      </Link>
      <div style={{
        background: 'rgba(10,19,32,0.8)',
        border: '1px solid rgba(22,100,192,0.2)',
        borderRadius: '20px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      }}>
        {/* Image Section */}
        <div style={{ flex: '1 1 400px', minHeight: '400px', position: 'relative' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        
        {/* Content Section */}
        <div style={{ flex: '1 1 400px', padding: '3rem 2rem', display: 'flex', flexDirection: 'column' }}>
          <span style={{ color: '#3a8be8', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
            {product.category || 'Гаджеты'}
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#e8f0f5', marginBottom: '1rem', lineHeight: 1.2 }}>
            {product.name}
          </h1>
          <p style={{ color: '#7d909e', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem', flexGrow: 1 }}>
            {product.description}
          </p>
          
          <div style={{ borderTop: '1px solid rgba(22,100,192,0.2)', paddingTop: '1.5rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#6ba6ff', marginBottom: '1.5rem' }}>
              {product.price.toLocaleString()} ₽
            </div>
            <button
              onClick={handleAddToCart}
              className="btn-primary"
              style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', borderRadius: '12px' }}
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductDetailPage;
