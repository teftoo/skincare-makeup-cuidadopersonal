import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiInstagram, FiFacebook } from 'react-icons/fi';

const Contacto = () => {
  const [form, setForm]     = useState({ nombre: '', email: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div style={{ paddingTop: '65px' }}>

      <div style={{ background: 'linear-gradient(135deg,#fdf0f8,#f3e5f5)', textAlign: 'center', padding: '5rem 2rem' }}>
        <p style={{ color: '#e91e8c', fontWeight: 600, letterSpacing: '3px', fontSize: '0.8rem', marginBottom: '0.5rem' }}>✦ Contáctanos ✦</p>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '2.8rem', color: '#1a1a2e' }}>Estamos para ti</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto', padding: '4rem 2rem' }}>

        {/* INFO */}
        <div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: '#9c27b0', marginBottom: '1.2rem' }}>Encuéntranos</h2>
          {[
            { Icon: FiMapPin,    text: 'Av. América, Edif. Montreal, Cochabamba' },
            { Icon: FiMapPin,    text: 'Megacenter Cochabamba' },
            { Icon: FiPhone,     text: '+591 4 000-0000' },
            { Icon: FiMail,      text: 'info@nuba.com.bo' },
            { Icon: FiInstagram, text: '@nubabelleza' },
            { Icon: FiFacebook,  text: 'NUBA Belleza Bolivia' },
          ].map(({ Icon, text }) => (
            <p key={text} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.8rem', color: '#374151', fontSize: '0.9rem' }}>
              <Icon size={16} color="#e91e8c" /> {text}
            </p>
          ))}
          <div style={{ background: '#fdf0f8', borderRadius: '12px', padding: '1rem 1.2rem', marginTop: '1.5rem' }}>
            <p style={{ color: '#374151', fontSize: '0.88rem', lineHeight: 1.8 }}>
              🕐 <strong>Horario:</strong><br />
              Lun–Sáb: 09:00–21:00<br />
              Dom: 11:00–18:00
            </p>
          </div>
        </div>

        {/* FORMULARIO */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', boxShadow: '0 8px 40px rgba(233,30,140,0.1)', border: '1px solid #f3e5f5' }}>
          {enviado ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>💌</p>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: '#9c27b0', marginBottom: '0.5rem' }}>¡Mensaje enviado!</h3>
              <p style={{ color: '#6b7280' }}>Nos pondremos en contacto pronto.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: '#9c27b0' }}>Escríbenos</h2>

              {[
                { key: 'nombre', label: 'Nombre',  type: 'text',  placeholder: 'Tu nombre' },
                { key: 'email',  label: 'Correo',  type: 'email', placeholder: 'tu@correo.com' },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 500, color: '#374151' }}>{label}</label>
                  <input
                    type={type} placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    required
                    style={{ padding: '12px 16px', border: '1.5px solid #e5e7eb', borderRadius: '12px', fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit', width: '100%' }}
                  />
                </div>
              ))}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 500, color: '#374151' }}>Mensaje</label>
                <textarea
                  placeholder="¿En qué podemos ayudarte?"
                  value={form.mensaje}
                  onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                  required rows={4}
                  style={{ padding: '12px 16px', border: '1.5px solid #e5e7eb', borderRadius: '12px', fontSize: '0.9rem', resize: 'vertical', outline: 'none', fontFamily: 'inherit', width: '100%' }}
                />
              </div>

              <button type="submit" style={{
                background: 'linear-gradient(135deg,#e91e8c,#9c27b0)',
                color: 'white', border: 'none', padding: '14px',
                borderRadius: '12px', fontSize: '1rem', fontWeight: 600,
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
                Enviar mensaje
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};

export default Contacto;