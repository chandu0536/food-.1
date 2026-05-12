import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Layout from './components/Layout';
import Cart from './components/Cart';
import Home from './pages/Home';
import Menu from './pages/Menu';
import PizzaSubmenu from './pages/PizzaSubmenu';
import BurgerSubmenu from './pages/BurgerSubmenu';
import FriesSubmenu from './pages/FriesSubmenu';
import SamosaSubmenu from './pages/SamosaSubmenu';
import SandwichSubmenu from './pages/SandwichSubmenu';
import BookTable from './pages/BookTable';
import OrderFood from './pages/OrderFood';
import AdminEntry from './pages/AdminEntry';
import AdminLogin from './pages/AdminLogin';
import AdminRegister from './pages/AdminRegister';
import AdminBookings from './pages/AdminBookings';
import AdminOrders from './pages/AdminOrders';
import About from './pages/About';
import Contact from './pages/Contact';
import Career from './pages/Career';

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/menu/pizza" element={<PizzaSubmenu />} />
            <Route path="/menu/burgers" element={<BurgerSubmenu />} />
            <Route path="/menu/fries" element={<FriesSubmenu />} />
            <Route path="/menu/samosas" element={<SamosaSubmenu />} />
            <Route path="/menu/sandwiches" element={<SandwichSubmenu />} />
            <Route path="/book" element={<BookTable />} />
            <Route path="/order" element={<OrderFood />} />
            <Route path="/admin" element={<AdminEntry />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/register" element={<AdminRegister />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career" element={<Career />} />
          </Routes>
        </Layout>
        <Cart />
        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;
