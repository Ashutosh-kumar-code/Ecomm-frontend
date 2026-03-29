import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loadUser } from './redux/authSlice';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Products from './pages/Products';
import Blank from './pages/Blank';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#F5F5DC' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/"            element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/products"     element={<Products />} />
            <Route path="/cart"        element={<Cart />} />
            <Route path="/login"       element={<Login />} />
            <Route path="/register"    element={<Register />} />
            <Route path="/checkout"    element={<Checkout />} />
            <Route path="/orders"      element={<Orders />} />
            <Route path="/profile"     element={<Profile />} />
            <Route path="/blank"       element={<Blank />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
