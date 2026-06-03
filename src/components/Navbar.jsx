import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiMenu,
  FiX,
  FiUser,
  FiLogOut,
  FiShoppingBag
} from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setOpen(false);
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        height: '65px',
        background: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 2px 20px rgba(233,30,140,0.1)',
        zIndex: 1000,
      }}
    >
      {/* LOGO */}
      <Link
        to="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          textDecoration: 'none',
        }}
      >
        <FiShoppingBag size={22} color="#e91e8c" />

        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#e91e8c',
            letterSpacing: '3px',
          }}
        >
          NUBA
        </span>

        <span
          style={{
            fontSize: '0.6rem',
            fontWeight: 500,
            color: '#9c27b0',
            letterSpacing: '4px',
            alignSelf: 'flex-end',
            marginBottom: '4px',
          }}
        >
          BELLEZA
        </span>
      </Link>

      {/* MENÚ */}
      <ul
        style={{
          display: 'flex',
          listStyle: 'none',
          gap: open ? '1rem' : '2rem',
          alignItems: 'center',

          ...(open
            ? {
                flexDirection: 'column',
                position: 'absolute',
                top: '65px',
                left: 0,
                right: 0,
                background: 'white',
                padding: '1.5rem',
                boxShadow: '0 8px 32px rgba(233,30,140,0.15)',
              }
            : {}),
        }}
      >
        {[
          ['/', 'Inicio'],
          ['/productos', 'Productos'],
          ['/sucursales', 'Sucursales'],
          ['/acerca', 'Acerca de'],
          ['/contacto', 'Contacto'],
        ].map(([ruta, nombre]) => (
          <li key={ruta}>
            <Link
              to={ruta}
              onClick={() => setOpen(false)}
              style={{
                textDecoration: 'none',
                color: '#1a1a2e',
                fontWeight: 500,
                fontSize: '0.9rem',
                letterSpacing: '0.5px',
              }}
            >
              {nombre}
            </Link>
          </li>
        ))}

        {user ? (
          <>
            <li>
              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                style={{
                  textDecoration: 'none',
                  color: '#1a1a2e',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                }}
              >
                Dashboard
              </Link>
            </li>

            <li>
              <button
                onClick={handleLogout}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'none',
                  border: '1px solid #e91e8c',
                  color: '#e91e8c',
                  padding: '7px 18px',
                  borderRadius: '25px',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontWeight: 500,
                  fontFamily: 'inherit',
                }}
              >
                <FiLogOut size={14} />
                Salir
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none',
                background:
                  'linear-gradient(135deg,#e91e8c,#9c27b0)',
                color: 'white',
                padding: '8px 20px',
                borderRadius: '25px',
                fontSize: '0.85rem',
                fontWeight: 500,
              }}
            >
              <FiUser size={14} />
              Ingresar
            </Link>
          </li>
        )}
      </ul>

      {/* BOTÓN HAMBURGUESA */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#1a1a2e',
        }}
      >
        {open ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>
    </nav>
  );
};

export default Navbar;