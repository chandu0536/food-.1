import { useNavigate } from 'react-router-dom';
import FoodItemCard from '../components/FoodItemCard';

const BurgerSubmenu = () => {
  const navigate = useNavigate();

  const burgers = [
    { name: 'Classic Veg Burger', desc: 'A soft bun filled with crispy veg patty, fresh lettuce, tomato, onion, and creamy mayo.', img: '/burger_classic_veg.png', prices: { Small: 80, Large: 130 } },
    { name: 'Cheese Burst Burger', desc: 'Loaded with a juicy patty and extra melted cheese for a rich, creamy taste.', img: '/burger_cheese_burst.png', prices: { Small: 120, Large: 190 } },
    { name: 'Chicken Crispy Burger', desc: 'Crispy fried chicken fillet with lettuce, mayo, and spicy sauce inside a toasted bun.', img: '/burger_chicken_crispy.png', prices: { Small: 140, Large: 220 } },
    { name: 'Spicy Paneer Burger', desc: 'Grilled paneer patty with onions, capsicum, lettuce, and spicy masala sauce.', img: '/burger_spicy_paneer.png', prices: { Small: 130, Large: 200 } },
    { name: 'Double Patty Burger', desc: 'A heavy burger with double patties, double cheese, and extra sauces.', img: '/burger_double_patty.png', prices: { Small: 160, Large: 260 } },
    { name: 'Healthy Grilled Burger', desc: 'Grilled chicken or veg patty with fresh vegetables and low-fat dressing.', img: '/burger_healthy_grilled.png', prices: { Small: 110, Large: 170 } },
  ];

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 10%' }}>
      <button className="btn" onClick={() => navigate('/menu')} style={{ marginBottom: '2rem' }}>← Back to Menu</button>
      <h2 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>Burgers</h2>
      <div className="menu-grid">
        {burgers.map((burger, i) => (
          <FoodItemCard key={i} {...burger} />
        ))}
      </div>
    </section>
  );
};

export default BurgerSubmenu;
