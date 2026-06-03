import React from 'react';
import { FiMessageCircle } from 'react-icons/fi';

const ChatFloatingButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        border: 'none',
        background: 'linear-gradient(135deg,#e91e8c,#9c27b0)',
        color: 'white',
        cursor: 'pointer',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        zIndex: 9999
      }}
    >
      <FiMessageCircle size={24} />
    </button>
  );
};

export default ChatFloatingButton;