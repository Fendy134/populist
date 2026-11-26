import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AdminLayout from './components/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Bands from './pages/Bands';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Orders from './pages/Orders';

import AdminDashboard from './admin/Dashboard';
import AdminProducts from './admin/Products';
import AdminCategories from './admin/Categories';
import AdminBands from './admin/Bands';
import AdminOrders from './admin/Orders';
import AdminPayments from './admin/Payments';
import AdminUsers from './admin/Users';

function CustomerLayout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--header-height)', minHeight: '100vh' }}>
        {children}
      </main>
      <FloatingWhatsApp />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Customer Routes */}
      <Route path="/" element={<CustomerLayout><Home /></CustomerLayout>} />
      <Route path="/shop" element={<CustomerLayout><Shop /></CustomerLayout>} />
      <Route path="/product/:slug" element={<CustomerLayout><ProductDetail /></CustomerLayout>} />
      <Route path="/bands" element={<CustomerLayout><Bands /></CustomerLayout>} />
      <Route path="/login" element={<CustomerLayout><Login /></CustomerLayout>} />
      <Route path="/register" element={<CustomerLayout><Register /></CustomerLayout>} />

      {/* Protected Customer Routes */}
      <Route path="/cart" element={
        <ProtectedRoute>
          <CustomerLayout><Cart /></CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/checkout" element={
        <ProtectedRoute>
          <CustomerLayout><Checkout /></CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/payment/:orderId" element={
        <ProtectedRoute>
          <CustomerLayout><Payment /></CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute>
          <CustomerLayout><Profile /></CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/orders" element={
        <ProtectedRoute>
          <CustomerLayout><Orders /></CustomerLayout>
        </ProtectedRoute>
      } />

      {/* Admin Routes */}
      <Route path="/admin" element={
        <AdminRoute><AdminLayout /></AdminRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="bands" element={<AdminBands />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="users" element={<AdminUsers />} />
      </Route>
    </Routes>
  );
}
