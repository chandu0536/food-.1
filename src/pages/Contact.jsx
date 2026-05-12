const Contact = () => {
  return (
    <section className="fade-in hero">
      <div className="glass-card" style={{ width: '500px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Contact Us</h2>
        <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
          <p>📍 123 Gourmet Street, Food City</p>
          <p>📞 +1 (234) 567-890</p>
          <p>📧 hello@foodsyn.com</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
          <div className="form-group"><input type="text" placeholder="Name" required /></div>
          <div className="form-group"><input type="email" placeholder="Email" required /></div>
          <div className="form-group"><textarea placeholder="Message" rows="3" required style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', width: '100%', padding: '0.8rem', color: 'white', fontFamily: 'inherit' }}></textarea></div>
          <button className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
