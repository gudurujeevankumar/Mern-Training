import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Nav from './Components/Nav';
import Home from './Components/Home';
import Products from './Components/Products';
import Productdetails from './Components/Productdetails';
import Contact from './Components/Contact';
import NotFound from './Components/NotFound';

// Helper component to scroll to top whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="folio-app-wrapper">
      <ScrollToTop />
      {/* Editorial Navigation Bar */}
      <Nav />

      {/* Primary Application Routes */}
      <main className="folio-main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<Productdetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
