import { useNavigate } from 'react-router-dom';
import FoodItemCard from '../components/FoodItemCard';

const SamosaSubmenu = () => {
  const navigate = useNavigate();

  const samosas = [
    { name: 'Classic Aloo Samosa', desc: 'Traditional samosa stuffed with spicy potato filling.', img: '/samosa_classic.png', prices: 20 },
    { name: 'Paneer Samosa', desc: 'Crispy outer layer filled with spiced paneer mixture.', img: '/samosa_paneer.png', prices: 35 },
    { name: 'Corn Cheese Samosa', desc: 'A tasty mix of sweet corn and cheese stuffing.', img: '/samosa_corn_cheese.png', prices: 45 },
    { name: 'Chicken Samosa', desc: 'Crunchy samosa filled with spicy minced chicken.', img: '/samosa_chicken.png', prices: 50 },
  ];

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 10%' }}>
      <button className="btn" onClick={() => navigate('/menu')} style={{ marginBottom: '2rem' }}>← Back to Menu</button>
      <h2 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>Samosas</h2>
      <div className="menu-grid">
        {samosas.map((s, i) => (
          <FoodItemCard key={i} {...s} hasSizes={false} />
        ))}
      </div>
    </section>
  );
};

export default SamosaSubmenu;
