import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="footer-links">
        <Link to="/contact">Help</Link>
        <Link to="/contact">Support</Link>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Copyright © food syn corporation 2026 all rights reserved build pwa-1-2-4445728
      </p>
    </footer>
  );
};

export default Footer;
