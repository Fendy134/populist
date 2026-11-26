import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, ArrowRight, UploadCloud, CheckCircle2 } from 'lucide-react';
import { orderService } from '../services/orderService';
import './Orders.css';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      try {
        const { data, error } = await orderService.getMyOrders();
        if (error) throw error;
        setOrders(data || []);
      } catch (err) {
        console.error('Failed to load orders:', err);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price || 0);
  };

  const getStatusBadge = (status) => {
    const s = status?.toLowerCase() || 'pending';
    if (s.includes('pending_payment') || s === 'pending') {
      return <span className="badge badge-pending">Pending Payment</span>;
    }
    if (s.includes('pending_verification')) {
      return <span className="badge badge-pending">Verification</span>;
    }
    if (s.includes('processing')) {
      return <span className="badge badge-processing">Processing</span>;
    }
    if (s.includes('shipped')) {
      return <span className="badge badge-shipped">Shipped</span>;
    }
    if (s.includes('completed')) {
      return <span className="badge badge-completed">Completed</span>;
    }
    if (s.includes('rejected') || s.includes('cancelled')) {
      return <span className="badge badge-rejected">Cancelled</span>;
    }
    return <span className="badge">{status}</span>;
  };

  return (
    <div className="orders-page container">
      <div className="page-header">
        <h1>MY ORDERS</h1>
        <p className="orders-subtitle">Track your band merch orders and payment status</p>
      </div>

      {loading ? (
        <div className="loading-spinner" />
      ) : orders.length > 0 ? (
        <div className="orders-list">
          {orders.map((order) => {
            const payment = order.payments?.[0];
            return (
              <div key={order.id} className="order-card">
                <div className="order-header-row">
                  <div>
                    <span className="order-num">ORDER #{order.order_number || order.id.slice(0, 8).toUpperCase()}</span>
                    <span className="order-date">
                      {new Date(order.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="order-badges">
                    {getStatusBadge(order.order_status)}
                  </div>
                </div>

                <div className="order-items-preview">
                  {order.order_items?.map((item) => (
                    <div key={item.id} className="order-item-row">
                      <img
                        src={item.product_image || 'https://placehold.co/60x60/1C1C1C/777?text=Item'}
                        alt={item.product_name}
                      />
                      <div className="order-item-info">
                        <h4>{item.product_name}</h4>
                        <span>Size: {item.size} • Qty: {item.quantity}</span>
                      </div>
                      <span className="order-item-subtotal">{formatPrice(item.subtotal)}</span>
                    </div>
                  ))}
                </div>

                <div className="order-footer-row">
                  <div className="order-total-block">
                    <span>Total Amount</span>
                    <strong>{formatPrice(order.total_amount)}</strong>
                  </div>

                  <div className="order-actions">
                    <Link to={`/payment/${order.id}`} className="btn btn-secondary btn-sm">
                      {payment?.payment_status === 'approved' ? 'View Receipt & Details' : 'Payment & Upload Proof'} <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <Package size={48} style={{ color: 'var(--secondary-gray)', marginBottom: '16px' }} />
          <h3>No Orders Yet</h3>
          <p>You haven't purchased any merchandise yet. Explore our latest drops!</p>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Go to Shop
          </Link>
        </div>
      )}
    </div>
  );
}
