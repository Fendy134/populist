import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, ShoppingCart, Package, Users, ArrowRight, CheckCircle, Clock } from 'lucide-react';
import { supabase } from '../services/supabase';
import './Admin.css';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [pendingPayments, setPendingPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      try {
        // 1. Orders count & revenue
        const { data: orders } = await supabase
          .from('orders')
          .select('id, order_number, total_amount, order_status, created_at');

        const totalOrders = orders?.length || 0;
        const paidOrders = orders?.filter(o => 
          o.order_status === 'processing' || o.order_status === 'shipped' || o.order_status === 'completed'
        ) || [];
        const totalRevenue = paidOrders.reduce((acc, o) => acc + (o.total_amount || 0), 0);

        // 2. Products count
        const { count: productCount } = await supabase
          .from('products')
          .select('*', { count: 'exact', head: true });

        // 3. Customers count
        const { count: userCount } = await supabase
          .from('profiles')
          .select('*', { count: 'exact', head: true })
          .eq('role', 'customer');

        setStats({
          totalRevenue,
          totalOrders,
          totalProducts: productCount || 0,
          totalUsers: userCount || 0
        });

        // Recent 5 orders (safe fetch without embedded relationship)
        const { data: recOrders } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5);

        if (recOrders && recOrders.length > 0) {
          const userIds = [...new Set(recOrders.map(o => o.user_id).filter(Boolean))];
          let profilesMap = {};
          if (userIds.length > 0) {
            const { data: profiles } = await supabase
              .from('profiles')
              .select('id, full_name, email')
              .in('id', userIds);
            if (profiles) {
              profilesMap = Object.fromEntries(profiles.map(p => [p.id, p]));
            }
          }
          setRecentOrders(recOrders.map(o => ({
            ...o,
            profiles: profilesMap[o.user_id] || {
              full_name: o.address_snapshot?.recipient_name || 'Customer',
              email: '-'
            }
          })));
        } else {
          setRecentOrders([]);
        }

        // Pending payments (safe fetch)
        const { data: pendPay } = await supabase
          .from('payments')
          .select('*, orders(id, order_number, total_amount, user_id, address_snapshot)')
          .eq('payment_status', 'pending_verification')
          .limit(5);

        if (pendPay && pendPay.length > 0) {
          const userIds = [...new Set(pendPay.map(p => p.orders?.user_id).filter(Boolean))];
          let profilesMap = {};
          if (userIds.length > 0) {
            const { data: profiles } = await supabase
              .from('profiles')
              .select('id, full_name, email')
              .in('id', userIds);
            if (profiles) {
              profilesMap = Object.fromEntries(profiles.map(p => [p.id, p]));
            }
          }
          setPendingPayments(pendPay.map(p => ({
            ...p,
            orders: p.orders ? {
              ...p.orders,
              profiles: profilesMap[p.orders.user_id] || {
                full_name: p.orders.address_snapshot?.recipient_name || 'Customer'
              }
            } : null
          })));
        } else {
          setPendingPayments([]);
        }

      } catch (err) {
        console.error('Error loading dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price || 0);
  };

  if (loading) {
    return <div className="loading-spinner" />;
  }

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1>ADMIN DASHBOARD OVERVIEW</h1>
          <p>Real-time analytics and store performance of POPULIST MERCH</p>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon"><DollarSign size={24} /></div>
          <div className="stat-info">
            <span>Total Revenue (Paid)</span>
            <h3>{formatPrice(stats.totalRevenue)}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><ShoppingCart size={24} /></div>
          <div className="stat-info">
            <span>Total Orders</span>
            <h3>{stats.totalOrders}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><Package size={24} /></div>
          <div className="stat-info">
            <span>Live Products</span>
            <h3>{stats.totalProducts}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><Users size={24} /></div>
          <div className="stat-info">
            <span>Total Customers</span>
            <h3>{stats.totalUsers}</h3>
          </div>
        </div>
      </div>

      <div className="admin-grid-two">
        {/* RECENT ORDERS */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Recent Orders</h3>
            <Link to="/admin/orders" className="view-all-link">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          {recentOrders.length > 0 ? (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((o) => (
                    <tr key={o.id}>
                      <td><strong>#{o.order_number || o.id.slice(0, 6)}</strong></td>
                      <td>{o.profiles?.full_name || 'Customer'}</td>
                      <td>{formatPrice(o.total_amount)}</td>
                      <td><span className="badge badge-processing">{o.order_status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="empty-hint" style={{ color: 'var(--secondary-gray)' }}>No orders placed yet.</p>
          )}
        </div>

        {/* PENDING PAYMENT VERIFICATIONS */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Payments Needing Verification</h3>
            <Link to="/admin/payments" className="view-all-link">
              Verify ({pendingPayments.length}) <ArrowRight size={14} />
            </Link>
          </div>
          {pendingPayments.length > 0 ? (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingPayments.map((p) => (
                    <tr key={p.id}>
                      <td>#{p.orders?.order_number || p.order_id.slice(0, 6)}</td>
                      <td>{p.orders?.profiles?.full_name || 'Customer'}</td>
                      <td>{formatPrice(p.orders?.total_amount)}</td>
                      <td>
                        <Link to="/admin/payments" className="btn btn-primary btn-sm">
                          Verify Proof
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success)', padding: '16px 0' }}>
              <CheckCircle size={18} />
              <span>All payment proofs have been verified!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
