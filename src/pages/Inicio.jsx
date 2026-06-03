import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar, FiHeart, FiShield } from 'react-icons/fi';

const categorias = [
  { emoji: '💄', nombre: 'Maquillaje',     desc: 'Maybelline, Vogue, Essence, Catrice y más' },
  { emoji: '🧴', nombre: 'Skincare',        desc: 'Filorga, SVR, Isdin, Uriage, Sesderma' },
  { emoji: '💆', nombre: 'Cuidado Capilar', desc: 'Loreal, Redken, Wella, Tec Italy' },
  { emoji: '👜', nombre: 'Accesorios',      desc: 'Carteras, gafas, bufandas y más' },
];

const valores = [
  { Icon: FiStar,   titulo: 'Calidad Premium', desc: 'Marcas internacionales seleccionadas' },
  { Icon: FiHeart,  titulo: 'Diversidad',       desc: 'Belleza para toda mujer boliviana' },
  { Icon: FiShield, titulo: 'Confianza',        desc: 'Más de 20 años de experiencia' },
];

const Inicio = () => (
  <div style={{ paddingTop: '65px' }}>

    {/* HERO */}
    <section style={{
      position: 'relative', height: '92vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #4a1040 50%, #9c27b0 100%)',
      overflow: 'hidden',
    }}>
      <video
        autoPlay muted loop playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }}
      >
        <source src="/video-nuba.mp4" type="video/mp4" />
      </video>

      <div style={{ position: 'relative', textAlign: 'center', color: 'white', padding: '0 1rem' }}>
        <p style={{ fontSize: '0.85rem', letterSpacing: '4px', color: '#f8a4d0', marginBottom: '1rem', fontWeight: 500 }}>
          ✦ Nueva Belleza ✦
        </p>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2.5rem,6vw,5rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '1.2rem' }}>
          Descubre tu<br />belleza única
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, marginBottom: '2rem' }}>
          Maquillaje · Skincare · Accesorios<br />Cochabamba, Bolivia
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/productos" style={{
            display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none',
            background: 'linear-gradient(135deg,#e91e8c,#9c27b0)',
            color: 'white', padding: '14px 32px', borderRadius: '30px',
            fontWeight: 600, fontSize: '0.95rem',
            boxShadow: '0 8px 25px rgba(233,30,140,0.4)',
          }}>
            Ver productos <FiArrowRight />
          </Link>
          <Link to="/acerca" style={{
            display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none',
            background: 'rgba(255,255,255,0.15)', color: 'white',
            border: '1px solid rgba(255,255,255,0.4)',
            padding: '14px 32px', borderRadius: '30px',
            fontWeight: 500, fontSize: '0.95rem',
          }}>
            Nuestra historia
          </Link>
        </div>
      </div>
    </section>

    {/* CATEGORÍAS */}
    <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '5rem 2rem', textAlign: 'center' }}>
      <p style={{ color: '#e91e8c', fontWeight: 600, letterSpacing: '3px', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
        Lo que encontrarás
      </p>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2.2rem', marginBottom: '2.5rem', color: '#1a1a2e' }}>
        Nuestras categorías
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.5rem' }}>
        {categorias.map((cat, i) => (
          <div key={i} style={{
            background: 'white', border: '1px solid #f8e4f3',
            borderRadius: '16px', padding: '2rem 1.5rem',
          }}>
            <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.8rem' }}>{cat.emoji}</span>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.1rem', color: '#1a1a2e', marginBottom: '0.5rem' }}>{cat.nombre}</h3>
            <p style={{ color: '#6b7280', fontSize: '0.85rem', lineHeight: 1.6 }}>{cat.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* BANNER */}
    <section style={{
      background: 'linear-gradient(135deg,#e91e8c 0%,#9c27b0 100%)',
      color: 'white', textAlign: 'center', padding: '5rem 2rem',
    }}>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2.5rem', marginBottom: '1rem' }}>
        Somos más que una tienda
      </h2>
      <p style={{ fontSize: '1.05rem', opacity: 0.9, lineHeight: 1.8, marginBottom: '2rem' }}>
        Un movimiento que celebra la singularidad de cada individuo.<br />
        Inspiramos confianza, autenticidad y diversidad.
      </p>
      <Link to="/productos" style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none',
        background: 'white', color: '#e91e8c',
        padding: '14px 36px', borderRadius: '30px', fontWeight: 600, fontSize: '0.95rem',
      }}>
        Explorar ahora <FiArrowRight />
      </Link>
    </section>

    {/* VALORES */}
    <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '5rem 2rem', textAlign: 'center' }}>
      <p style={{ color: '#e91e8c', fontWeight: 600, letterSpacing: '3px', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
        ¿Por qué elegirnos?
      </p>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2.2rem', marginBottom: '2.5rem', color: '#1a1a2e' }}>
        Nuestros valores
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.5rem' }}>
        {valores.map(({ Icon, titulo, desc }, i) => (
          <div key={i} style={{ background: '#fdf0f8', borderRadius: '16px', padding: '2.5rem 1.5rem' }}>
            <div style={{ color: '#e91e8c', marginBottom: '1rem' }}><Icon size={28} /></div>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.1rem', marginBottom: '0.5rem', color: '#1a1a2e' }}>{titulo}</h3>
            <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>

  </div>
);

export default Inicio;