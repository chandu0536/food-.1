import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section className="hero fade-in">
      <h1 className="floating">Food syn</h1>
      <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>Gourmet Dining, Reimagined.</p>
      <div className="hero-btns">
        <Link to="/book" className="btn btn-primary">Book a Table</Link>
        <Link to="/menu" className="btn btn-primary" style={{ background: 'transparent', border: '2px solid var(--primary)' }}>Order Food</Link>
      </div>
    </section>
  );
};

export default Home;
