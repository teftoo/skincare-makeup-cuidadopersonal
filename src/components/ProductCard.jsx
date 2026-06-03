import React from 'react';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div style={{
      background: 'white',
      borderRadius: '18px',
      overflow: 'hidden',
      boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
      transition: '0.3s'
    }}>

      <img
        src={product.fotografia}
        style={{ width: '100%', height: 220, objectFit: 'cover' }}
      />

      <div style={{ padding: 15 }}>

        <h3>{product.titulo}</h3>
        <p style={{ fontSize: 12, color: '#666' }}>
          {product.descripcion}
        </p>

        <p style={{ color: '#e91e63', fontWeight: 'bold' }}>
          Bs {product.precio}
        </p>

        <div style={{ display: 'flex', gap: 10 }}>

          <button
            onClick={() => addToCart(product)}
            style={{
              flex: 1,
              background: 'linear-gradient(135deg,#e91e63,#9c27b0)',
              color: 'white',
              border: 'none',
              padding: 10,
              borderRadius: 10,
              cursor: 'pointer'
            }}
          >
            <FiShoppingCart /> Agregar
          </button>

          <button style={{
            background: '#fff',
            border: '1px solid #ddd',
            padding: 10,
            borderRadius: 10
          }}>
            <FiHeart />
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;