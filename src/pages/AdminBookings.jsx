import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Security Check: Redirect to login if not authenticated
    if (localStorage.getItem('adminLoggedIn') !== 'true') {
      navigate('/admin/login');
      return;
    }

    const q = query(collection(db, 'bookings'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const bookingsData = [];
      querySnapshot.forEach((doc) => {
        bookingsData.push({ ...doc.data(), id: doc.id });
      });
      setBookings(bookingsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 5%' }}>
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Live Table Bookings</h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/admin/orders" className="btn">View Orders</Link>
            <Link to="/admin" className="btn btn-secondary">Admin Dashboard</Link>
          </div>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading bookings...</p>
        ) : (
          <div className="admin-table-container">
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Guests</th>
                  <th>Reserved For</th>
                  <th>Booking Date</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length > 0 ? bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{booking.bookingId}</td>
                    <td>{booking.name}</td>
                    <td>{booking.phone}</td>
                    <td>{booking.guests} Guests</td>
                    <td style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{booking.dateTime}</td>
                    <td style={{ fontSize: '0.8rem' }}>{booking.date}</td>
                    <td style={{ fontSize: '0.8rem' }}>{booking.email}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>No bookings found yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminBookings;
