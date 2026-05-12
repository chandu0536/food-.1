import { useNavigate, Link } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

const AdminLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userId = e.target[0].value;
    const password = e.target[1].value;

    try {
      const userRef = doc(db, 'admins', userId);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const userData = userSnap.data();
        if (userData.password === password) {
          // Success! Save to session and redirect
          localStorage.setItem('adminLoggedIn', 'true');
          localStorage.setItem('adminUser', userId);
          alert("Login Successful!");
          navigate('/admin/bookings');
        } else {
          alert("Incorrect Password!");
        }
      } else {
        alert("User ID not found! Please register first.");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <section className="fade-in hero">
      <div className="glass-card" style={{ width: '400px' }}>
        <h2 style={{ marginBottom: '2rem', textDecoration: 'underline' }}>Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>User ID</label>
            <input type="text" required placeholder="Enter User ID" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" required placeholder="Enter your password" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
        </form>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Don't have an account? <Link to="/admin/register" style={{ color: 'var(--primary)' }}>Register</Link>
        </p>
      </div>
    </section>
  );
};

export default AdminLogin;
