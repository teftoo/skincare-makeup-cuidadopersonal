import React, { useEffect, useState } from 'react';
import { getProductos } from '../services/api';
import { FiSearch, FiShoppingCart } from 'react-icons/fi';

import ProductCard from '../components/ProductCard';
import CartDrawer from '../components/CartDrawer';
import { useCart } from '../context/CartContext';

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [cargando, setCargando] = useState(true);
  const [openCart, setOpenCart] = useState(false);

  const { cart } = useCart();

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await getProductos();
        setProductos(data);
      } catch (err) {
        console.log(err);
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, []);

  const productosFiltrados = productos.filter((p) =>
    p.titulo?.toLowerCase().includes(filtro.toLowerCase()) ||
    p.descripcion?.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div style={{ paddingTop: '65px', minHeight: '100vh', background: '#fafafa' }}>

      {/* HEADER */}
      <section style={{
        background: 'linear-gradient(135deg,#fdf0f8,#f3e5f5)',
        textAlign: 'center',
        padding: '4rem 2rem'
      }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '3rem',
          color: '#1a1a2e'
        }}>
          Productos NUBA
        </h1>

        <p style={{ color: '#666' }}>
          Maquillaje, skincare y belleza profesional
        </p>

        {/* BUSCADOR */}
        <div style={{ maxWidth: 500, margin: '20px auto', position: 'relative' }}>
          <FiSearch style={{
            position: 'absolute',
            left: 15,
            top: 15,
            color: '#9c27b0'
          }} />

          <input
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            placeholder="Buscar productos..."
            style={{
              width: '100%',
              padding: '12px 12px 12px 40px',
              borderRadius: 30,
              border: '1px solid #ddd',
              outline: 'none'
            }}
          />
        </div>
      </section>

      {/* BOTÓN CARRITO */}
      <button
        onClick={() => setOpenCart(true)}
        style={{
          position: 'fixed',
          bottom: 30,
          right: 30,
          background: 'linear-gradient(135deg,#e91e63,#9c27b0)',
          border: 'none',
          color: 'white',
          width: 65,
          height: 65,
          borderRadius: '50%',
          cursor: 'pointer',
          fontSize: 20,
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
        }}
      >
        🛒 {cart.length}
      </button>

      {/* PRODUCTOS */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: 20,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))',
        gap: 20
      }}>
        {cargando ? (
          <p>Cargando productos...</p>
        ) : productosFiltrados.length === 0 ? (
          <p>No hay productos</p>
        ) : (
          productosFiltrados.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))
        )}
      </div>

      {/* CARRITO */}
      <CartDrawer
        open={openCart}
        onClose={() => setOpenCart(false)}
      />

    </div>
  );
};

export default Productos;