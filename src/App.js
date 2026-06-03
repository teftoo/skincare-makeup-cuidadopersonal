import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Inicio from './pages/Inicio';
import Login from './pages/Login';
import Productos from './pages/Productos';
import Dashboard from './pages/Dashboard';
import Sucursales from './pages/Sucursales';
import Acerca from './pages/Acerca';

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import ChatWidget from './components/ChatWidget';
import ChatFloatingButton from './components/ChatFloatingButton';

function App() {
  const [openChat, setOpenChat] = useState(false);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>

          <Navbar />

          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/login" element={<Login />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/sucursales" element={<Sucursales />} />
            <Route path="/acerca" element={<Acerca />} />
          </Routes>

          <Footer />

          {/* CHAT */}
          <ChatFloatingButton onClick={() => setOpenChat(true)} />

          {openChat && (
            <ChatWidget onClose={() => setOpenChat(false)} />
          )}

        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;