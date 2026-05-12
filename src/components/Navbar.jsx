import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav>
      <Link to="/" className="logo">Food syn</Link>
      <ul className="nav-links">
        <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
        <li><Link to="/menu" className={isActive('/menu') ? 'active' : ''}>Menu</Link></li>
        <li><Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link></li>
        <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link></li>
        <li><Link to="/admin" className={isActive('/admin') ? 'active' : ''}>Admin login</Link></li>
        <li><Link to="/career" className={isActive('/career') ? 'active' : ''}>Career</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
