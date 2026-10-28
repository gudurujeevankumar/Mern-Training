import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductsPage from './pages/ProductsPage';
import ProductPlaceholder from './components/ProductPlaceholder';
import ProductDetail from './components/ProductDetail';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navigation Bar with React Router */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow-1">
        <Routes>
          {/* Redirect root / to /products */}
          <Route path="/" element={<Navigate to="/products" replace />} />

          {/* Master-Detail Products Route with Nested Outlets */}
          <Route path="/products" element={<ProductsPage />}>
            {/* When /products (default): right side shows empty placeholder */}
            <Route index element={<ProductPlaceholder />} />
            {/* When /products/:id: right side shows the selected product's details */}
            <Route path=":id" element={<ProductDetail />} />
          </Route>

          {/* About Route */}
          <Route path="/about" element={<AboutPage />} />

          {/* 404 Fallback Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
