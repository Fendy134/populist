import { useState, useEffect } from 'react';
import { Check, X, Eye } from 'lucide-react';
import { paymentService } from '../services/paymentService';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminPayments() {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    loadPayments();
  }, []);

  async function loadPayments() {
    setLoading(true);
    try {
      const { data, error } = await paymentService.getAllPayments();
      if (error) {
        console.warn('Payments fetch note:', error);
      }
      setPayments(data || []);
    } catch (err) {
      console.error('Failed to load payments:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleVerify = async (paymentId, status) => {
    try {
      const { error } = await paymentService.verifyPayment(paymentId, status, user.id);
      if (error) throw error;
      toast.success(`Payment ${status === 'approved' ? 'Approved' : 'Rejected'}`);
      loadPayments();
    } catch (err) {
      toast.error('Failed to verify payment');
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
          <h1>MANUAL PAYMENT VERIFICATION</h1>
          <p>Inspect customer transfer receipts and approve/reject orders</p>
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
                <th>Total</th>
                <th>Receipt Proof</th>
                <th>Status</th>
                <th>Verification Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '36px', color: 'var(--secondary-gray)' }}>
                    Belum ada bukti transfer pembayaran yang perlu diverifikasi.
                  </td>
                </tr>
              ) : (
                payments.map((p) => {
                  const proofUrl = paymentService.getPaymentProofUrl(p.payment_proof_url);
                  return (
                    <tr key={p.id}>
                      <td>
                        <strong>#{p.orders?.order_number || p.order_id?.slice(0, 6)}</strong>
                      </td>
                      <td>
                        <div>{p.orders?.profiles?.full_name || 'Customer'}</div>
                        <div style={{ fontSize: '11px', color: 'var(--secondary-gray)' }}>{p.orders?.profiles?.email}</div>
                      </td>
                      <td><strong>{formatPrice(p.orders?.total_amount)}</strong></td>
                      <td>
                        {p.payment_proof_url ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <img
                              src={proofUrl}
                              alt="Receipt"
                              className="proof-thumbnail"
                              onClick={() => setPreviewImage(proofUrl)}
                            />
                            <button
                              className="action-icon-btn"
                              onClick={() => setPreviewImage(proofUrl)}
                              title="View Full Receipt"
                            >
                              <Eye size={16} />
                            </button>
                          </div>
                        ) : (
                          <span style={{ fontSize: '12px', color: 'var(--secondary-gray)' }}>No proof uploaded</span>
                        )}
                      </td>
                      <td>
                        <span className={`badge ${
                          p.payment_status === 'approved' ? 'badge-approved' :
                          p.payment_status === 'rejected' ? 'badge-rejected' : 'badge-pending'
                        }`}>
                          {p.payment_status}
                        </span>
                      </td>
                      <td>
                        <div className="action-btn-group">
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handleVerify(p.id, 'approved')}
                            disabled={p.payment_status === 'approved'}
                            style={{ background: '#4CAF50' }}
                          >
                            <Check size={14} /> Approve
                          </button>
                          <button
                            className="btn btn-sm btn-secondary"
                            onClick={() => handleVerify(p.id, 'rejected')}
                            disabled={p.payment_status === 'rejected'}
                            style={{ borderColor: 'var(--signal-red)', color: 'var(--signal-red)' }}
                          >
                            <X size={14} /> Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* RECEIPT PREVIEW MODAL */}
      {previewImage && (
        <div className="modal-overlay" onClick={() => setPreviewImage(null)}>
          <div className="modal" style={{ maxWidth: '600px', textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '16px' }}>Transfer Receipt Proof</h3>
            <img
              src={previewImage}
              alt="Payment proof full"
              style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '4px' }}
            />
            <button
              className="btn btn-secondary"
              onClick={() => setPreviewImage(null)}
              style={{ marginTop: '20px' }}
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
