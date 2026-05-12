import { useState } from 'react';
import { useCart } from '../context/CartContext';

const FoodItemCard = ({ name, desc, prices, img, hasSizes = true }) => {
  const [size, setSize] = useState('Small');
  const { addToCart, setIsCartOpen } = useCart();

  const currentPrice = hasSizes ? prices[size] : prices;

  const handleAdd = () => {
    addToCart({
      name,
      price: currentPrice,
      size: hasSizes ? size : null
    });
    // Optional: Open cart drawer automatically when adding
    setIsCartOpen(true);
  };

  return (
    <div className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
      {img && (
        <div style={{ width: '100%', height: '180px', overflow: 'hidden', borderRadius: '12px', marginBottom: '1rem' }}>
          <img src={img} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}
      <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{name}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', flexGrow: 1 }}>{desc}</p>
      
      <div style={{ marginTop: '1.5rem' }}>
        {hasSizes && (
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem' }}>Select Size</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['Small', 'Large'].map(s => (
                <button 
                  key={s}
                  onClick={() => setSize(s)}
                  className="btn"
                  style={{ 
                    padding: '0.4rem 0.8rem', 
                    fontSize: '0.8rem',
                    background: size === s ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--glass-border)',
                    flex: 1
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#fff' }}>₹{currentPrice}</span>
          <button 
            onClick={handleAdd}
            className="btn btn-primary" 
            style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodItemCard;
