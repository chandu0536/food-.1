import { useNavigate } from 'react-router-dom';
import FoodItemCard from '../components/FoodItemCard';

const PizzaSubmenu = () => {
  const navigate = useNavigate();

  const pizzas = [
    { name: 'Margherita Pizza', desc: 'Classic tomato sauce, mozzarella, and fresh basil.', img: '/pizza_margherita.png', prices: { Small: 199, Large: 349 } },
    { name: 'Pepperoni Pizza', desc: 'Topped with spicy pepperoni slices and extra cheese.', img: '/pizza_pepperoni.png', prices: { Small: 249, Large: 449 } },
    { name: 'Veggie Pizza', desc: 'Loaded with capsicum, onion, tomato, and mushrooms.', img: '/pizza_veggie.png', prices: { Small: 229, Large: 399 } },
    { name: 'Chicken Pizza', desc: 'BBQ grilled chicken, onions, and smoky sauce.', img: '/pizza_chicken.png', prices: { Small: 299, Large: 549 } },
    { name: 'Hawaiian Pizza', desc: 'A sweet and savory combination of pineapple and ham.', img: '/pizza_hawaiian.png', prices: { Small: 249, Large: 449 } },
  ];

  return (
    <section className="fade-in" style={{ padding: 'var(--nav-height) 10%' }}>
      <button className="btn" onClick={() => navigate('/menu')} style={{ marginBottom: '2rem' }}>← Back to Menu</button>
      <h2 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>Pizza Selection</h2>
      <div className="menu-grid">
        {pizzas.map((pizza, i) => (
          <FoodItemCard key={i} {...pizza} />
        ))}
      </div>
    </section>
  );
};

export default PizzaSubmenu;
