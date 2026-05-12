import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const OrderFood = () => {
  const navigate = useNavigate();
  const { cartItems, total, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Generate Unique Token (FS-ORD-RANDOM)
    const token = `FS-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const paymentStatus = paymentMethod === 'Online' ? 'Completed / Paid' : 'Pending / Not Done';
    
    const orderData = {
      orderId: token,
      customer: {
        name: e.target.name.value,
        phone: e.target.phone.value,
        email: e.target.email.value,
        address: e.target.address.value,
        landmark: e.target.landmark.value,
      },
      items: cartItems.map(item => ({ name: item.name, size: item.size, price: item.price })),
      total: total,
      payment: paymentMethod,
      paymentStatus: paymentStatus,
      date: new Date().toLocaleString()
    };

    try {
      console.log('Storing Order in Database...', orderData);
      await addDoc(collection(db, 'orders'), orderData);
      alert(`Order Placed Successfully!\n\nYour Order Token is: ${token}\n\nPlease keep this token for tracking.`);
      
      clearCart();
      navigate('/');
    } catch (error) {
      console.error('Error saving order: ', error);
      alert('There was an error placing your order. Please try again.');
    }
  };

  return (
    <section className="fade-in hero" style={{ padding: 'var(--nav-height) 0' }}>
      <div className="glass-card" style={{ width: '500px', textAlign: 'left' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary)' }}>Complete Your Order</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="mandatory">Name</label>
            <input name="name" type="text" required placeholder="Enter your full name" />
          </div>
          
          <div className="form-group">
            <label className="mandatory">Phone number</label>
            <input name="phone" type="tel" required placeholder="10-digit mobile number" />
          </div>
          
          <div className="form-group">
            <label className="mandatory">Email ID</label>
            <input name="email" type="email" required placeholder="yourname@example.com" />
          </div>
          
          <div className="form-group">
            <label className="mandatory">Address</label>
            <input name="address" type="text" required placeholder="Flat / House No. / Street" />
          </div>

          <div className="form-group">
            <label className="mandatory">Landmark</label>
            <input name="landmark" type="text" required placeholder="E.g. Near City Mall" />
          </div>

          <div className="form-group" style={{ marginTop: '2rem' }}>
            <label style={{ marginBottom: '1rem', display: 'block' }}>Payment Method</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                type="button"
                onClick={() => setPaymentMethod('COD')}
                style={{
                  flex: 1,
                  padding: '1rem',
                  borderRadius: '12px',
                  border: '1px solid var(--glass-border)',
                  background: paymentMethod === 'COD' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  transition: 'var(--transition)'
                }}
              >
                Cash on delivery
              </button>
              <button 
                type="button"
                onClick={() => setPaymentMethod('Online')}
                style={{
                  flex: 1,
                  padding: '1rem',
                  borderRadius: '12px',
                  border: '1px solid var(--glass-border)',
                  background: paymentMethod === 'Online' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  transition: 'var(--transition)'
                }}
              >
                Make Payment
              </button>
            </div>
          </div>

          <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '15px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Items Total:</span>
              <span>₹{total}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: '800' }}>
              <span>Grand Total:</span>
              <span style={{ color: 'var(--primary)' }}>₹{total}</span>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem', padding: '1.2rem', fontSize: '1.1rem' }}>
            {paymentMethod === 'Online' ? 'Pay & Confirm Order' : 'Confirm Order (COD)'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default OrderFood;
