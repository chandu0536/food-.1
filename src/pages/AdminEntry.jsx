import { Link } from 'react-router-dom';

const AdminEntry = () => {
  return (
    <section className="fade-in hero">
      <div className="glass-card" style={{ width: '400px' }}>
        <h2 style={{ marginBottom: '2rem' }}>Admin Portal</h2>
        <Link to="/admin/login" className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem', textAlign: 'center' }}>Admin Login</Link>
        <Link to="/admin/register" className="btn btn-primary" style={{ width: '100%', background: 'transparent', border: '2px solid var(--primary)', textAlign: 'center' }}>Admin Registration</Link>
      </div>
    </section>
  );
};

export default AdminEntry;
