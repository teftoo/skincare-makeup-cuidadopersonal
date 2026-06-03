import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import { enviarMensajeChat } from '../services/api';

const ChatWidget = ({ onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await enviarMensajeChat(input);

      setMessages([
        ...newMessages,
        { role: 'bot', text: res.respuesta }
      ]);
    } catch {
      setMessages([
        ...newMessages,
        { role: 'bot', text: 'Error al conectar con NUBA AI' }
      ]);
    }

    setLoading(false);
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '90px',
      right: '20px',
      width: '360px',
      height: '500px',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 9999,
      overflow: 'hidden'
    }}>

      {/* HEADER */}
      <div style={{
        background: 'linear-gradient(135deg,#e91e8c,#9c27b0)',
        color: 'white',
        padding: '12px',
        display: 'flex',
        justifyContent: 'space-between'
      }}>
        <strong>NUBA AI 💄</strong>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white' }}>
          <FiX />
        </button>
      </div>

      {/* CHAT */}
      <div style={{ flex: 1, padding: '10px', overflowY: 'auto' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ textAlign: m.role === 'user' ? 'right' : 'left' }}>
            <span style={{
              display: 'inline-block',
              padding: '10px',
              margin: '5px',
              borderRadius: '12px',
              background: m.role === 'user' ? '#e91e8c' : '#eee',
              color: m.role === 'user' ? 'white' : 'black'
            }}>
              {m.text}
            </span>
          </div>
        ))}
        {loading && <p>Escribiendo...</p>}
      </div>

      {/* INPUT */}
      <div style={{ display: 'flex', borderTop: '1px solid #eee' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe..."
          style={{ flex: 1, padding: '10px', border: 'none' }}
        />
        <button onClick={sendMessage} style={{
          background: '#9c27b0',
          color: 'white',
          border: 'none',
          padding: '10px'
        }}>
          ➤
        </button>
      </div>

    </div>
  );
};

export default ChatWidget;