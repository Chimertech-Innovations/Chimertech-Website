import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// Sheri's Pages
import Home from './pages/Home';
import About from './pages/About';

// Tarakesh's Pages
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Technology from './pages/Technology';

// Mohan's Pages
import Ecosystem from './pages/Ecosystem';
import Services from './pages/Services';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/ecosystem" element={<Ecosystem />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
