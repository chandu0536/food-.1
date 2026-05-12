import { useNavigate } from 'react-router-dom';

const Menu = () => {
  const navigate = useNavigate();

  const categories = [
    { name: 'French Fries', img: '/fries.png', path: '/menu/fries' },
    { name: 'Burger', img: '/burger.png', path: '/menu/burgers' },
    { name: 'Samosa', img: '/samosa.png', path: '/menu/samosas' },
    { name: 'Sandwich', img: '/sandwich.png', path: '/menu/sandwiches' },
    { name: 'Pizza', img: '/pizza.png', path: '/menu/pizza' },
  ];

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 10%' }}>
      <h2 style={{ fontSize: '3rem', margin: '2rem 0', textAlign: 'center' }}>Our Menu</h2>
      <div className="menu-grid">
        {categories.map((cat, i) => (
          <div key={i} className="menu-item" onClick={() => navigate(cat.path)}>
            <img src={cat.img} alt={cat.name} />
            <div className="menu-item-overlay"><h3>{cat.name}</h3></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
