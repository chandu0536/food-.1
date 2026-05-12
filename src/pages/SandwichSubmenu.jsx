import { useNavigate } from 'react-router-dom';
import FoodItemCard from '../components/FoodItemCard';

const SandwichSubmenu = () => {
  const navigate = useNavigate();

  const sandwiches = [
    { name: 'Veg Grilled Sandwich', desc: 'Bread filled with vegetables, cheese, and grilled to perfection.', img: '/sandwich_veg.png', prices: 90 },
    { name: 'Cheese Corn Sandwich', desc: 'Soft bread stuffed with sweet corn and melted cheese.', img: '/sandwich_cheese_corn.png', prices: 110 },
    { name: 'Chicken Sandwich', desc: 'Bread layered with chicken pieces, mayo, and fresh veggies.', img: '/sandwich_chicken.png', prices: 150 },
    { name: 'Club Sandwich', desc: 'Multi-layer sandwich with vegetables, cheese, chicken, and sauces.', img: '/sandwich_club.png', prices: 190 },
  ];

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 10%' }}>
      <button className="btn" onClick={() => navigate('/menu')} style={{ marginBottom: '2rem' }}>← Back to Menu</button>
      <h2 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>Sandwiches</h2>
      <div className="menu-grid">
        {sandwiches.map((s, i) => (
          <FoodItemCard key={i} {...s} hasSizes={false} />
        ))}
      </div>
    </section>
  );
};

export default SandwichSubmenu;
