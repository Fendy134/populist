import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Tags, Music2, ClipboardList,
  CreditCard, Users, ChevronLeft
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './AdminLayout.css';

const navItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { path: '/admin/products', icon: Package, label: 'Products' },
  { path: '/admin/categories', icon: Tags, label: 'Categories' },
  { path: '/admin/bands', icon: Music2, label: 'Bands' },
  { path: '/admin/orders', icon: ClipboardList, label: 'Orders' },
  { path: '/admin/payments', icon: CreditCard, label: 'Payments' },
  { path: '/admin/users', icon: Users, label: 'Customers' },
];

export default function AdminLayout() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <button className="back-to-store" onClick={() => navigate('/')}>
            <ChevronLeft size={16} />
            <span>Back to Store</span>
          </button>
          <h2>Admin Panel</h2>
          <p className="admin-user">{profile?.full_name || 'Admin'}</p>
        </div>
        <nav className="admin-nav">
          {navItems.map(({ path, icon: Icon, label, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
