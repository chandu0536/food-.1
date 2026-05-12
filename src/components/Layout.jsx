import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const bgMap = {
  '/': '/hero_food_background.png',
  '/menu': '/hero_food_background.png',
  '/menu/pizza': '/pizza.png',
  '/menu/burgers': '/burger.png',
  '/menu/fries': '/fries.png',
  '/menu/samosas': '/samosa.png',
  '/menu/sandwiches': '/sandwich.png',
  '/book': '/hero_food_background.png',
  '/order': '/hero_food_background.png',
  '/admin': '/hero_food_background.png',
  '/admin/login': '/hero_food_background.png',
  '/admin/register': '/hero_food_background.png',
  '/admin/bookings': '/hero_food_background.png',
  '/admin/orders': '/hero_food_background.png',
  '/about': '/hero_food_background.png',
  '/contact': '/hero_food_background.png',
  '/career': '/hero_food_background.png',
};

const Layout = ({ children }) => {
  const location = useLocation();
  const [bgImage, setBgImage] = useState(bgMap['/']);

  useEffect(() => {
    const currentBg = bgMap[location.pathname] || bgMap['/'];
    setBgImage(currentBg);
  }, [location]);

  return (
    <>
      <div className="bg-overlay" style={{ backgroundImage: `url('${bgImage}')` }}></div>
      <div className="vignette"></div>
      <main>{children}</main>
    </>
  );
};

export default Layout;
