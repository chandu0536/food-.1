import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const BookTable = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Generate Unique Booking ID (FS-BK-RANDOM)
    const bookingId = `FS-BK-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const bookingData = {
      bookingId: bookingId,
      name: e.target[0].value,
      phone: e.target[1].value,
      email: e.target[2].value,
      address: e.target[3].value,
      guests: e.target[4].value,
      dateTime: e.target[5].value,
      date: new Date().toLocaleString()
    };

    try {
      console.log('Storing Booking in Database...', bookingData);
      await addDoc(collection(db, 'bookings'), bookingData);
      alert(`Booking Successful!\n\nYour Booking ID is: ${bookingId}\n\nPlease present this ID at the restaurant.`);
      
      navigate('/');
    } catch (error) {
      console.error('Error saving booking: ', error);
      alert('There was an error saving your booking. Please try again.');
    }
  };

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 15%' }}>
      <div className="glass-card">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem' }}>Book a Table</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="mandatory">Name</label>
            <input type="text" required placeholder="Enter your name" />
          </div>
          <div className="form-group">
            <label className="mandatory">Phone Number</label>
            <input type="tel" required placeholder="Enter phone number" />
          </div>
          <div className="form-group">
            <label className="mandatory">Email ID</label>
            <input type="email" required placeholder="email@example.com" />
          </div>
          <div className="form-group">
            <label className="mandatory">Address</label>
            <input type="text" required placeholder="Your address" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="mandatory">Number of Guest</label>
              <input type="number" required min="1" max="10" defaultValue="2" />
            </div>
            <div className="form-group">
              <label className="mandatory">Date and Time</label>
              <input type="datetime-local" required />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Pay and Submit</button>
        </form>
      </div>
    </section>
  );
};

export default BookTable;
