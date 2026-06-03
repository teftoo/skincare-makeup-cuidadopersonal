import React from 'react';
import { FiInstagram, FiFacebook, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Footer = () => (
  <footer style={{ background: '#1a1a2e', color: 'white', padding: '3rem 2rem 1.5rem', marginTop: '4rem' }}>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '2rem', maxWidth: '1100px', margin: '0 auto 2rem' }}>

      <div>
        <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#e91e8c', fontSize: '1.4rem', marginBottom: '0.5rem', letterSpacing: '2px' }}>
          NUBA BELLEZA
        </h3>
        <p style={{ color: '#aaa', fontSize: '0.85rem', lineHeight: 1.6 }}>
          Celebrando la singularidad de cada persona.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <a href="https://instagram.com/nubabelleza" target="_blank" rel="noreferrer" style={{ color: '#e91e8c' }}><FiInstagram size={20} /></a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ color: '#e91e8c' }}><FiFacebook size={20} /></a>
          <a href="mailto:info@nuba.com.bo" style={{ color: '#e91e8c' }}><FiMail size={20} /></a>
        </div>
      </div>

      <div>
        <h4 style={{ color: '#f8a4d0', marginBottom: '0.8rem', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1px' }}>Menú</h4>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[['/', 'Inicio'], ['/productos', 'Productos'], ['/acerca', 'Acerca de'], ['/contacto', 'Contacto']].map(([href, label]) => (
            <li key={href}>
              <a href={href} style={{ color: '#ccc', textDecoration: 'none', fontSize: '0.85rem' }}>{label}</a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 style={{ color: '#f8a4d0', marginBottom: '0.8rem', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '1px' }}>Contacto</h4>
        <p style={{ color: '#ccc', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
          <FiMapPin size={14} /> Av. América, Edif. Montreal, Cbba.
        </p>
        <p style={{ color: '#ccc', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
          <FiPhone size={14} /> +591 4 000-0000
        </p>
        <p style={{ color: '#ccc', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
          <FiMail size={14} /> info@nuba.com.bo
        </p>
        <p style={{ color: '#ccc', fontSize: '0.82rem', marginTop: '0.4rem' }}>
          Lun–Sáb: 09:00–21:00 | Dom: 11:00–18:00
        </p>
      </div>

    </div>

    <div style={{ textAlign: 'center', color: '#666', fontSize: '0.78rem', borderTop: '1px solid #333', paddingTop: '1.2rem' }}>
      © 2024 NUBA Belleza — Cochabamba, Bolivia. Todos los derechos reservados.
    </div>

  </footer>
);

export default Footer;