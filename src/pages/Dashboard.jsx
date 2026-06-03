import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getProductos, crearProducto, eliminarProducto } from '../services/api';
import { FiPlus, FiTrash2, FiPackage, FiUsers, FiBarChart2 } from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [form, setForm]           = useState({ titulo: '', descripcion: '', fotografia: '', precio: '' });
  const [cargando, setCargando]   = useState(false);
  const [tab, setTab]             = useState('productos');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    cargarProductos();
  }, [user]);

  const cargarProductos = async () => {
    try {
      const data = await getProductos();
      setProductos(data);
    } catch {
      setProductos([
        { _id: '1', titulo: 'Base Maybelline Fit Me',  descripcion: 'Cobertura media, acabado natural.', precio: 85,  fotografia: '', categoria: 'Maquillaje' },
        { _id: '2', titulo: 'Sérum Vitamina C Isdin',  descripcion: 'Ilumina y unifica el tono de piel.', precio: 210, fotografia: '', categoria: 'Skincare'   },
        { _id: '3', titulo: 'Máscara Essence Lash',    descripcion: 'Volumen y definición para pestañas.', precio: 45,  fotografia: '', categoria: 'Maquillaje' },
      ]);
    }
  };

  const handleCrear = async (e) => {
    e.preventDefault();
    setCargando(true);
    try {
      await crearProducto(form);
      setForm({ titulo: '', descripcion: '', fotografia: '', precio: '' });
      await cargarProductos();
      setTab('productos');
    } catch { console.error('Error al crear'); }
    finally { setCargando(false); }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return;
    try {
      await eliminarProducto(id);
      await cargarProductos();
    } catch { console.error('Error al eliminar'); }
  };

  return (
    <div style={{ paddingTop: '65px', minHeight: '100vh', background: '#fdf9fd' }}>

      {/* CABECERA */}
      <div style={{
        background: 'linear-gradient(135deg,#e91e8c,#9c27b0)',
        color: 'white', padding: '3rem 2rem', textAlign: 'center',
      }}>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2rem', marginBottom: '0.3rem' }}>
          Panel de administración
        </h1>
        <p style={{ opacity: 0.9, fontSize: '1rem' }}>
          Bienvenida, {user?.nombre || user?.email} 💜
        </p>
      </div>

      {/* STATS */}
      <div style={{
        display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center',
        maxWidth: '900px', margin: '-1.5rem auto 0', padding: '0 2rem',
      }}>
        {[
          { Icon: FiPackage,  valor: productos.length, label: 'Productos', color: '#e91e8c' },
          { Icon: FiUsers,    valor: 1,                label: 'Usuarios',  color: '#9c27b0' },
          { Icon: FiBarChart2,valor: 'Activo',         label: 'Estado',    color: '#d4a017' },
        ].map(({ Icon, valor, label, color }) => (
          <div key={label} style={{
            background: 'white', borderRadius: '16px', padding: '1.2rem 2rem',
            display: 'flex', alignItems: 'center', gap: '1rem',
            boxShadow: '0 8px 30px rgba(0,0,0,0.08)', flex: '1 1 160px',
          }}>
            <Icon size={24} style={{ color }} />
            <div>
              <p style={{ fontWeight: 700, fontSize: '1.5rem', color: '#1a1a2e' }}>{valor}</p>
              <p style={{ color: '#6b7280', fontSize: '0.8rem' }}>{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CONTENIDO */}
      <div style={{ maxWidth: '900px', margin: '2.5rem auto', padding: '0 2rem' }}>

        {/* TABS */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {[['productos', 'Productos'], ['agregar', '+ Agregar']].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} style={{
              padding: '10px 24px', borderRadius: '20px', fontFamily: 'inherit',
              fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer',
              border: tab === key ? 'none' : '1.5px solid #e5d0f0',
              background: tab === key ? 'linear-gradient(135deg,#e91e8c,#9c27b0)' : 'white',
              color: tab === key ? 'white' : '#6b7280',
            }}>
              {label}
            </button>
          ))}
        </div>

        {/* LISTA PRODUCTOS */}
        {tab === 'productos' && (
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #f3e5f5', overflow: 'hidden' }}>
            {productos.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>No hay productos registrados.</p>
            ) : productos.map((p) => (
              <div key={p._id} style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '1rem 1.5rem', borderBottom: '1px solid #f9f0fc',
              }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '10px',
                  background: '#fdf0f8', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0,
                }}>
                  {p.fotografia
                    ? <img src={p.fotografia} alt={p.titulo} style={{ width: '100%', height: '100%', borderRadius: '10px', objectFit: 'cover' }} onError={(e) => { e.target.style.display = 'none'; }} />
                    : <FiPackage size={22} color="#e91e8c" />
                  }
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1a1a2e' }}>{p.titulo}</p>
                  <p style={{ color: '#6b7280', fontSize: '0.8rem', marginTop: '2px' }}>{p.descripcion?.slice(0, 70)}...</p>
                </div>
                {p.precio && (
                  <span style={{ color: '#e91e8c', fontWeight: 700, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>
                    Bs. {p.precio}
                  </span>
                )}
                <button onClick={() => handleEliminar(p._id)} style={{
                  background: '#fff0f0', border: 'none', color: '#dc2626',
                  padding: '8px', borderRadius: '8px', cursor: 'pointer',
                }}>
                  <FiTrash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* FORMULARIO AGREGAR */}
        {tab === 'agregar' && (
          <form onSubmit={handleCrear} style={{
            background: 'white', borderRadius: '16px', padding: '2rem',
            border: '1px solid #f3e5f5', display: 'flex', flexDirection: 'column', gap: '1.2rem',
          }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.3rem', color: '#1a1a2e' }}>
              Nuevo producto
            </h3>

            {[
              { key: 'titulo',      label: 'Título',       type: 'text',   placeholder: 'Nombre del producto' },
              { key: 'fotografia',  label: 'URL Imagen',   type: 'text',   placeholder: 'https://imagen.com/foto.jpg' },
              { key: 'precio',      label: 'Precio (Bs.)', type: 'number', placeholder: '0' },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 500, color: '#374151' }}>{label}</label>
                <input
                  type={type} placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required={key !== 'fotografia'}
                  style={{
                    padding: '12px 16px', border: '1.5px solid #e5e7eb',
                    borderRadius: '12px', fontSize: '0.9rem',
                    outline: 'none', fontFamily: 'inherit', width: '100%',
                  }}
                />
              </div>
            ))}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500, color: '#374151' }}>Descripción</label>
              <textarea
                placeholder="Describe el producto..."
                value={form.descripcion}
                onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                required rows={3}
                style={{
                  padding: '12px 16px', border: '1.5px solid #e5e7eb',
                  borderRadius: '12px', fontSize: '0.9rem', resize: 'vertical',
                  outline: 'none', fontFamily: 'inherit', width: '100%',
                }}
              />
            </div>

            <button type="submit" disabled={cargando} style={{
              background: 'linear-gradient(135deg,#e91e8c,#9c27b0)',
              color: 'white', border: 'none', padding: '14px',
              borderRadius: '12px', fontSize: '1rem', fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit', marginTop: '0.5rem',
            }}>
              {cargando ? 'Guardando...' : 'Guardar producto'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

export default Dashboard;