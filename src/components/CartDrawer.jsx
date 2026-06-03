import React from 'react';
import { useCart } from '../context/CartContext';

const CartDrawer = ({ open, onClose }) => {
  const { cart, total, removeFromCart, clearCart } = useCart();

  if (!open) return null;

  return (
    <div style={{
      position: 'fixed',
      right: 0,
      top: 0,
      width: 350,
      height: '100%',
      background: 'white',
      boxShadow: '-5px 0 20px rgba(0,0,0,0.2)',
      padding: 20,
      zIndex: 2000
    }}>

      <h2>🛒 Mi Carrito</h2>

      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: 10 }}>
          <p>{item.titulo}</p>
          <p>Qty: {item.cantidad}</p>
          <p>Bs {item.precio}</p>

          <button onClick={() => removeFromCart(item.id)}>
            Eliminar
          </button>
        </div>
      ))}

      <hr />

      <h3>Total: Bs {total}</h3>

      <button onClick={clearCart}>
        Vaciar carrito
      </button>

      <button style={{
        width: '100%',
        marginTop: 10,
        background: 'green',
        color: 'white',
        padding: 10
      }}>
        Finalizar pedido
      </button>

      <button onClick={onClose}>
        Cerrar
      </button>

    </div>
  );
};

export default CartDrawer;