import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { UploadCloud, CheckCircle, Clock, Copy, AlertCircle, FileText, ArrowRight } from 'lucide-react';
import { orderService } from '../services/orderService';
import { paymentService } from '../services/paymentService';
import toast from 'react-hot-toast';
import './Payment.css';

export default function Payment() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadOrderDetails();
  }, [orderId]);

  async function loadOrderDetails() {
    setLoading(true);
    try {
      const { data, error } = await orderService.getOrderById(orderId);
      if (error) throw error;
      setOrder(data);
      if (data?.payments && data.payments.length > 0) {
        setPayment(data.payments[0]);
      }
    } catch (err) {
      console.error('Failed to load order:', err);
      toast.error('Order not found');
    } finally {
      setLoading(false);
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price || 0);
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(selectedFile.type)) {
      toast.error('Only JPG, PNG, and WebP files are accepted');
      return;
    }

    if (selectedFile.size > 2 * 1024 * 1024) {
      toast.error('File size cannot exceed 2MB');
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleUploadProof = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error('Please choose a payment proof image');
      return;
    }

    setUploading(true);
    try {
      const { error } = await paymentService.uploadPaymentProof(orderId, file);
      if (error) throw error;

      toast.success('Payment proof uploaded successfully! Awaiting verification.');
      await loadOrderDetails();
    } catch (err) {
      console.error('Upload proof error:', err);
      toast.error(err.message || 'Failed to upload payment proof');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="loading-spinner" style={{ minHeight: '60vh' }} />;
  }

  if (!order) {
    return (
      <div className="container empty-state">
        <h2>Order Not Found</h2>
        <Link to="/orders" className="btn btn-primary" style={{ marginTop: '16px' }}>View My Orders</Link>
      </div>
    );
  }

  const isVerified = payment?.payment_status === 'approved';
  const isPendingVerification = payment?.payment_status === 'pending_verification';

  return (
    <div className="payment-page container">
      <div className="page-header">
        <div className="order-number-tag">ORDER #{order.order_number || order.id.slice(0, 8).toUpperCase()}</div>
        <h1>MANUAL BANK TRANSFER</h1>
        <p className="payment-subtitle">
          Please complete your transfer to one of our official bank accounts and submit your receipt.
        </p>
      </div>

      <div className="payment-grid">
        {/* PAYMENT DETAILS */}
        <div className="payment-instructions-card">
          <div className="amount-banner">
            <span>Total Payment Required</span>
            <h2>{formatPrice(order.total_amount)}</h2>
            <p>Please transfer the exact amount above to speed up verification.</p>
          </div>

          <div className="bank-accounts">
            <h3>SELECT BANK ACCOUNT</h3>

            <div className="bank-card">
              <div className="bank-logo-badge bca">BCA</div>
              <div className="bank-info">
                <span className="bank-name">Bank Central Asia (BCA)</span>
                <span className="account-number">8831 2940 11</span>
                <span className="account-holder">a.n. POPULIST MERCH INDONESIA</span>
              </div>
              <button
                className="btn btn-secondary btn-sm copy-btn"
                onClick={() => copyToClipboard('8831294011', 'BCA Account')}
              >
                <Copy size={14} /> Copy
              </button>
            </div>

            <div className="bank-card">
              <div className="bank-logo-badge mandiri">MANDIRI</div>
              <div className="bank-info">
                <span className="bank-name">Bank Mandiri</span>
                <span className="account-number">1370 0291 8844 1</span>
                <span className="account-holder">a.n. POPULIST MERCH INDONESIA</span>
              </div>
              <button
                className="btn btn-secondary btn-sm copy-btn"
                onClick={() => copyToClipboard('1370029188441', 'Mandiri Account')}
              >
                <Copy size={14} /> Copy
              </button>
            </div>
          </div>

          {/* STEP BY STEP INSTRUCTIONS */}
          <div className="instructions-steps">
            <h4>Instructions:</h4>
            <ol>
              <li>Open your m-Banking (BCA Mobile / Livin' by Mandiri) or visit an ATM.</li>
              <li>Select Transfer to BCA or Mandiri using the account number above.</li>
              <li>Input transfer amount: <strong>{formatPrice(order.total_amount)}</strong>.</li>
              <li>Add remarks: <strong>#{order.order_number || order.id.slice(0, 8).toUpperCase()}</strong>.</li>
              <li>Save or screenshot the transfer transaction receipt.</li>
              <li>Upload the proof on the right panel.</li>
            </ol>
          </div>
        </div>

        {/* UPLOAD PROOF & STATUS */}
        <div className="payment-status-card">
          <h3>Payment Status</h3>

          <div className="status-indicator-box">
            {isVerified ? (
              <div className="status-content status-verified">
                <CheckCircle size={36} />
                <div>
                  <h4>Payment Verified & Approved</h4>
                  <p>Your order is now being processed for shipping.</p>
                </div>
              </div>
            ) : isPendingVerification ? (
              <div className="status-content status-pending">
                <Clock size={36} />
                <div>
                  <h4>Awaiting Admin Verification</h4>
                  <p>We have received your receipt. Our team will verify it shortly (approx. 1-2 hours).</p>
                </div>
              </div>
            ) : (
              <div className="status-content status-unpaid">
                <AlertCircle size={36} />
                <div>
                  <h4>Awaiting Payment Proof</h4>
                  <p>Upload your transfer receipt below so our team can approve your order.</p>
                </div>
              </div>
            )}
          </div>

          {!isVerified && (
            <form onSubmit={handleUploadProof} className="upload-proof-form">
              <h4>{isPendingVerification ? 'Update Receipt Proof' : 'Upload Transfer Receipt'}</h4>
              <p className="file-hint">JPG, PNG, WebP up to 2MB</p>

              <div className="dropzone-area">
                <input
                  type="file"
                  id="receipt-file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                />
                <label htmlFor="receipt-file" className="dropzone-label">
                  {preview ? (
                    <img src={preview} alt="Receipt preview" className="proof-preview-img" />
                  ) : (
                    <>
                      <UploadCloud size={32} />
                      <span>Click or Drag & Drop receipt screenshot</span>
                    </>
                  )}
                </label>
              </div>

              <button
                type="submit"
                className="btn btn-primary submit-proof-btn"
                disabled={!file || uploading}
              >
                {uploading ? 'Uploading Receipt...' : 'Submit Payment Proof'}
              </button>
            </form>
          )}

          <div style={{
            background: 'rgba(37, 211, 102, 0.12)',
            border: '1px solid rgba(37, 211, 102, 0.4)',
            borderRadius: '4px',
            padding: '14px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '12px', color: '#FFFFFF', marginBottom: '8px' }}>
              Ada kendala atau ingin konfirmasi cepat via WhatsApp?
            </p>
            <a
              href={`https://wa.me/62895385043701?text=Halo%20POPULIST%20MERCH,%20saya%20sudah%20transfer%20untuk%20Order%20%23${order.order_number || order.id.slice(0, 8)}%20total%20${formatPrice(order.total_amount)}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#25D366',
                color: '#FFFFFF',
                padding: '8px 16px',
                borderRadius: '2px',
                fontSize: '12px',
                fontWeight: '700',
                textDecoration: 'none'
              }}
            >
              Konfirmasi via WhatsApp (+62 895-3850-43701)
            </a>
          </div>

          <div className="order-summary-sidebar">
            <h4>Order Items Snapshot</h4>
            <div className="mini-order-items">
              {order.order_items?.map((it) => (
                <div key={it.id} className="mini-item">
                  <div className="mini-item-name">{it.product_name} ({it.size}) × {it.quantity}</div>
                  <div className="mini-item-price">{formatPrice(it.subtotal)}</div>
                </div>
              ))}
            </div>
            <div className="mini-total-row">
              <span>Total Bill</span>
              <strong>{formatPrice(order.total_amount)}</strong>
            </div>
          </div>

          <Link to="/orders" className="btn btn-secondary view-orders-btn">
            View All My Orders <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
