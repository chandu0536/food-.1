import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, total, average, removeFromCart, isCartOpen, setIsCartOpen } = useCart();

  return (
    <>
      {/* Floating FS Symbol at Bottom Right */}
      <div 
        onClick={() => setIsCartOpen(!isCartOpen)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '65px',
          height: '65px',
          background: 'linear-gradient(45deg, var(--primary), var(--secondary))',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '1.6rem',
          fontWeight: '800',
          cursor: 'pointer',
          boxShadow: '0 8px 25px var(--primary-glow)',
          zIndex: 3000,
          transition: 'var(--transition)',
          border: '2px solid rgba(255,255,255,0.2)'
        }}
        className="floating"
      >
        FS
        {cartItems.length > 0 && (
          <div style={{
            position: 'absolute',
            top: '-5px',
            left: '-5px',
            background: 'white',
            color: 'var(--primary)',
            borderRadius: '50%',
            width: '24px',
            height: '24px',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            {cartItems.length}
          </div>
        )}
      </div>

      {/* Bottom-Up Sliding Cart Panel */}
      <div style={{
        position: 'fixed',
        bottom: isCartOpen ? '100px' : '-100%',
        right: '20px',
        width: '350px',
        maxHeight: '75vh',
        background: 'rgba(15, 15, 15, 0.95)',
        backdropFilter: 'blur(30px)',
        borderRadius: '24px',
        border: '1px solid var(--glass-border)',
        zIndex: 2999,
        transition: '0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 -20px 50px rgba(0,0,0,0.6)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--primary)', margin: 0 }}>My Selection</h3>
          {/* Sliding Arrow to close - points down */}
          <button 
            onClick={() => setIsCartOpen(false)} 
            style={{ 
              background: 'rgba(255,123,0,0.1)', 
              border: '1px solid var(--glass-border)', 
              color: 'var(--primary)', 
              cursor: 'pointer', 
              fontSize: '1.2rem',
              borderRadius: '12px',
              padding: '0.5rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition)',
              fontWeight: 'bold'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(5px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            ↓ Slide Away
          </button>
        </div>

        <div style={{ flexGrow: 1, overflowY: 'auto', paddingRight: '5px' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <p style={{ color: 'var(--text-muted)' }}>Your selection is empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.cartId} style={{ 
                background: 'rgba(255,255,255,0.03)', 
                padding: '1rem', 
                borderRadius: '15px', 
                marginBottom: '0.8rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid rgba(255,255,255,0.05)'
              }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.95rem' }}>{item.name}</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.2rem 0' }}>{item.size || 'Regular'}</p>
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>₹{item.price}</span>
                </div>
                <button 
                  onClick={() => removeFromCart(item.cartId)}
                  style={{ background: 'none', border: 'none', color: '#ff4444', fontSize: '0.8rem', cursor: 'pointer', fontWeight: '600' }}
                >
                  [Remove]
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.2rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Average price per item:</span>
              <span style={{ fontWeight: '600' }}>₹{average}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', fontWeight: '800', marginBottom: '1.2rem' }}>
              <span>Grand Total:</span>
              <span style={{ color: 'var(--primary)' }}>₹{total}</span>
            </div>
            <button 
              onClick={() => {
                setIsCartOpen(false);
                navigate('/order');
              }}
              className="btn btn-primary" 
              style={{ width: '100%', padding: '0.8rem' }}
            >
              Checkout Now
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
