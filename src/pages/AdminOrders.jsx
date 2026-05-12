import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Security Check: Redirect to login if not authenticated
    if (localStorage.getItem('adminLoggedIn') !== 'true') {
      navigate('/admin/login');
      return;
    }

    const q = query(collection(db, 'orders'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const ordersData = [];
      querySnapshot.forEach((doc) => {
        ordersData.push({ ...doc.data(), id: doc.id });
      });
      setOrders(ordersData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 5%' }}>
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Live Food Orders</h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/admin/bookings" className="btn">View Bookings</Link>
            <Link to="/admin" className="btn btn-secondary">Admin Dashboard</Link>
          </div>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading orders...</p>
        ) : (
          <div className="admin-table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer Name</th>
                  <th>Phone</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Date/Time</th>
                  <th>Payment Method</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.length > 0 ? orders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{order.orderId}</td>
                    <td>{order.customer?.name}</td>
                    <td>{order.customer?.phone}</td>
                    <td>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.9rem' }}>
                        {order.items?.map((item, idx) => (
                          <li key={idx}>• {item.name} {item.size ? `(${item.size})` : ''}</li>
                        ))}
                      </ul>
                    </td>
                    <td style={{ fontWeight: 'bold' }}>₹{order.total}</td>
                    <td style={{ fontSize: '0.8rem' }}>{order.date}</td>
                    <td>{order.payment}</td>
                    <td>
                      <span style={{ 
                        padding: '0.3rem 0.6rem', 
                        borderRadius: '5px', 
                        fontSize: '0.8rem',
                        background: order.paymentStatus?.includes('Completed') ? 'rgba(0,255,0,0.1)' : 'rgba(255,255,0,0.1)',
                        color: order.paymentStatus?.includes('Completed') ? '#00ff00' : '#ffff00'
                      }}>
                        {order.paymentStatus || 'Pending'}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>No orders found yet.</td>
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

export default AdminOrders;
