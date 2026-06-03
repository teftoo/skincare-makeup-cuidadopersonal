import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const Login = () => {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [verPass, setVerPass] = useState(false);
  const [error, setError]     = useState('');
  const [cargando, setCargando] = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError('');
    try {
      const data = await loginUser(form);
      login(data.user, data.token);
      navigate('/dashboard');
    } catch {
      setError('Credenciales incorrectas. Intenta nuevamente.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg,#fdf0f8 0%,#f3e5f5 100%)',
      padding: '5rem 1rem',
    }}>
      <div style={{
        background: 'white', borderRadius: '24px', padding: '3rem 2.5rem',
        width: '100%', maxWidth: '420px',
        boxShadow: '0 20px 60px rgba(233,30,140,0.12)',
      }}>

        {/* CABECERA */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2.5rem', color: '#e91e8c', letterSpacing: '6px', marginBottom: '0.3rem' }}>
            NUBA
          </h1>
          <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>Bienvenida de vuelta ✨</p>
        </div>

        {/* ERROR */}
        {error && (
          <div style={{
            background: '#fef2f2', color: '#dc2626',
            border: '1px solid #fecaca', padding: '0.75rem 1rem',
            borderRadius: '10px', fontSize: '0.85rem', marginBottom: '1.5rem',
          }}>
            {error}
          </div>
        )}

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 500, color: '#374151' }}>Correo electrónico</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <FiMail size={16} style={{ position: 'absolute', left: '14px', color: '#9c27b0' }} />
              <input
                type="email" name="email"
                value={form.email} onChange={handleChange}
                placeholder="tu@correo.com" required
                style={{
                  width: '100%', padding: '12px 14px 12px 42px',
                  border: '1.5px solid #e5e7eb', borderRadius: '12px',
                  fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 500, color: '#374151' }}>Contraseña</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <FiLock size={16} style={{ position: 'absolute', left: '14px', color: '#9c27b0' }} />
              <input
                type={verPass ? 'text' : 'password'} name="password"
                value={form.password} onChange={handleChange}
                placeholder="••••••••" required
                style={{
                  width: '100%', padding: '12px 42px 12px 42px',
                  border: '1.5px solid #e5e7eb', borderRadius: '12px',
                  fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit',
                }}
              />
              <button
                type="button" onClick={() => setVerPass(!verPass)}
                style={{ position: 'absolute', right: '14px', background: 'none', border: 'none', cursor: 'pointer', color: '#9c27b0' }}
              >
                {verPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={cargando} style={{
            background: 'linear-gradient(135deg,#e91e8c,#9c27b0)',
            color: 'white', border: 'none', padding: '14px',
            borderRadius: '12px', fontSize: '1rem', fontWeight: 600,
            cursor: 'pointer', marginTop: '0.5rem',
            letterSpacing: '0.5px', fontFamily: 'inherit',
          }}>
            {cargando ? 'Ingresando...' : 'Ingresar'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;