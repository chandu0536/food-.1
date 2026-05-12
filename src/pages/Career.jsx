const Career = () => {
  return (
    <section className="fade-in hero">
      <div className="glass-card" style={{ maxWidth: '600px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Join the Team</h2>
        <p style={{ marginBottom: '2rem' }}>We are always looking for passionate chefs, servers, and innovators to join our gourmet journey.</p>
        <button className="btn btn-primary" onClick={() => alert('Applications opening soon!')}>View Openings</button>
      </div>
    </section>
  );
};

export default Career;
