import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/ui/navbar/Navbar';
import { Footer } from './components/ui/footer/Footer';
import { ToastContainer } from './components/ui/modals/ToastContainer';

// Import Pages
import { HomePage } from './pages/home/HomePage';
import { ProductsPage } from './pages/products/ProductsPage';
import { ProductDetailsPage } from './pages/product-details/ProductDetailsPage';
import { CartPage } from './pages/cart/CartPage';
import { WishlistPage } from './pages/wishlist/WishlistPage';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { ProfilePage } from './pages/profile/ProfilePage';
import { AdminPage } from './pages/admin/AdminPage';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          {/* Global Sticky Navbar */}
          <Navbar />

          {/* Toast Notification Container */}
          <ToastContainer />

          {/* Page Routing */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductDetailsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </main>

          {/* Global Editorial Footer */}
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
