import { useState, useEffect } from 'react';
import { orderService } from '../services/orderService';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    setLoading(true);
    try {
      const { data, error } = await orderService.getAllOrders();
      if (error) {
        console.warn('Orders fetch note:', error);
      }
      setOrders(data || []);
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const { error } = await orderService.updateOrderStatus(orderId, newStatus);
      if (error) throw error;
      toast.success(`Order status updated to ${newStatus}`);
      loadOrders();
    } catch (err) {
      toast.error('Failed to update order status');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price || 0);
  };

  return (
    <div className="admin-page-container">
      <div className="admin-page-header">
        <div>
          <h1>ORDER MANAGEMENT</h1>
          <p>Track all merchandise purchases, customer shipping details, and fulfillment</p>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner" />
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Recipient & City</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '36px', color: 'var(--secondary-gray)' }}>
                    Belum ada data pesanan (order) yang masuk.
                  </td>
                </tr>
              ) : (
                orders.map((o) => {
                  const addr = o.address_snapshot;
                  return (
                    <tr key={o.id}>
                      <td>
                        <strong>#{o.order_number || o.id.slice(0, 6)}</strong>
                        <div style={{ fontSize: '11px', color: 'var(--secondary-gray)' }}>
                          {new Date(o.created_at).toLocaleDateString('id-ID')}
                        </div>
                      </td>
                      <td>
                        <div>{o.profiles?.full_name || 'Customer'}</div>
                        <div style={{ fontSize: '11px', color: 'var(--secondary-gray)' }}>{o.profiles?.email}</div>
                      </td>
                      <td>
                        <div>{addr?.recipient_name || 'N/A'}</div>
                        <div style={{ fontSize: '12px', color: 'var(--secondary-gray)' }}>
                          {addr?.city || '-'}, {addr?.province || '-'}
                        </div>
                      </td>
                      <td>
                        {o.order_items?.map((it) => (
                          <div key={it.id} style={{ fontSize: '12px', marginBottom: '2px' }}>
                            • {it.product_name} ({it.size}) × {it.quantity}
                          </div>
                        ))}
                      </td>
                      <td><strong>{formatPrice(o.total_amount)}</strong></td>
                      <td>
                        <span className="badge badge-processing">{o.order_status}</span>
                      </td>
                      <td>
                        <select
                          className="form-input"
                          style={{ padding: '6px 28px 6px 10px', fontSize: '12px', width: 'auto' }}
                          value={o.order_status}
                          onChange={(e) => handleStatusChange(o.id, e.target.value)}
                        >
                          <option value="pending_payment">Pending Payment</option>
                          <option value="pending_verification">Verification</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
