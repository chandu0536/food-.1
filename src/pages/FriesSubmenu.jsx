import { useNavigate } from 'react-router-dom';
import FoodItemCard from '../components/FoodItemCard';

const FriesSubmenu = () => {
  const navigate = useNavigate();

  const fries = [
    { name: 'Classic Salted Fries', desc: 'Golden crispy fries with light salt seasoning.', img: '/fries_classic.png', prices: { Small: 60, Large: 100 } },
    { name: 'Peri Peri Fries', desc: 'Crispy fries tossed in spicy peri peri masala.', img: '/fries_peri_peri.png', prices: { Small: 80, Large: 130 } },
    { name: 'Cheese Fries', desc: 'Hot fries topped with creamy melted cheese.', img: '/fries_cheese.png', prices: { Small: 100, Large: 150 } },
    { name: 'Masala Fries', desc: 'Indian-style fries mixed with chat masala and spices.', img: '/fries_masala.png', prices: { Small: 80, Large: 130 } },
    { name: 'Loaded Fries', desc: 'Fries topped with cheese, mayo, onions, and sauces.', img: '/fries_loaded.png', prices: { Small: 140, Large: 210 } },
    { name: 'Garlic Herb Fries', desc: 'Fries flavored with garlic butter and herbs.', img: '/fries_garlic.png', prices: { Small: 90, Large: 140 } },
  ];

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 10%' }}>
      <button className="btn" onClick={() => navigate('/menu')} style={{ marginBottom: '2rem' }}>← Back to Menu</button>
      <h2 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>French Fries</h2>
      <div className="menu-grid">
        {fries.map((f, i) => (
          <FoodItemCard key={i} {...f} />
        ))}
      </div>
    </section>
  );
};

export default FriesSubmenu;
