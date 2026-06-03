import React, { useState } from 'react';
import { enviarMensajeChat } from '../services/api';

const Chatbot = () => {

  const [mensaje, setMensaje] = useState('');
  const [respuesta, setRespuesta] = useState('');
  const [cargando, setCargando] = useState(false);

  const enviar = async () => {

    if (!mensaje.trim()) return;

    setCargando(true);

    try {

      const data = await enviarMensajeChat(mensaje);

      setRespuesta(data.respuesta);

    } catch (error) {

      setRespuesta(
        'No se pudo conectar con el asistente.'
      );

    }

    setCargando(false);
  };

  return (
    <div
      style={{
        paddingTop: '100px',
        minHeight: '100vh',
        background: '#fdf9fd',
        padding: '120px 20px'
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'white',
          padding: '30px',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,.08)'
        }}
      >

        <h1
          style={{
            textAlign: 'center',
            color: '#e91e8c'
          }}
        >
          Asistente Virtual NUBA 💄
        </h1>

        <p
          style={{
            textAlign: 'center',
            color: '#666'
          }}
        >
          Consulta productos, maquillaje y cuidado facial
        </p>

        <textarea
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Escribe tu pregunta..."
          rows="4"
          style={{
            width: '100%',
            marginTop: '20px',
            padding: '15px',
            borderRadius: '10px',
            border: '1px solid #ddd'
          }}
        />

        <button
          onClick={enviar}
          disabled={cargando}
          style={{
            marginTop: '15px',
            width: '100%',
            padding: '12px',
            border: 'none',
            borderRadius: '10px',
            background:
              'linear-gradient(135deg,#e91e8c,#9c27b0)',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          {cargando
            ? 'Consultando...'
            : 'Preguntar'}
        </button>

        {respuesta && (
          <div
            style={{
              marginTop: '25px',
              padding: '20px',
              background: '#faf5ff',
              borderRadius: '10px'
            }}
          >
            <strong>Respuesta:</strong>

            <p
              style={{
                marginTop: '10px',
                whiteSpace: 'pre-wrap'
              }}
            >
              {respuesta}
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Chatbot;