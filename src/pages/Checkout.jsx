import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Truck, ArrowLeft, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/orderService';
import toast from 'react-hot-toast';
import './Checkout.css';

export default function Checkout() {
  const { user, profile } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    recipient_name: profile?.full_name || '',
    phone: profile?.phone || '',
    address: '',
    city: 'Jakarta Selatan',
    province: 'DKI Jakarta',
    postal_code: '',
    courier: 'JNE Regular',
    notes: ''
  });

  const [shippingCost, setShippingCost] = useState(25000); // Standard flat shipping
  const [submitting, setSubmitting] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price || 0);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'courier') {
      if (value.includes('Express')) setShippingCost(40000);
      else if (value.includes('Cargo')) setShippingCost(35000);
      else setShippingCost(25000);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (!formData.recipient_name || !formData.phone || !formData.address || !formData.city) {
      toast.error('Please complete all required shipping fields');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
      return;
    }

    setSubmitting(true);
    try {
      const orderPayload = {
        addressData: {
          recipient_name: formData.recipient_name,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          province: formData.province,
          postal_code: formData.postal_code,
          courier: formData.courier,
          notes: formData.notes
        },
        cartItems: cartItems,
        subtotal: cartTotal,
        shippingCost: shippingCost
      };

      const { data: orderId, error } = await orderService.createOrder(orderPayload);
      if (error) throw error;

      await clearCart();
      toast.success('Order placed successfully!');
      navigate(`/payment/${orderId}`);
    } catch (err) {
      console.error('Checkout error:', err);
      toast.error(err.message || 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  const finalTotal = cartTotal + shippingCost;

  return (
    <div className="checkout-page container">
      <div className="checkout-nav">
        <Link to="/cart" className="back-link">
          <ArrowLeft size={16} /> Back to Cart
        </Link>
      </div>

      <div className="page-header">
        <h1>SHIPPING & CHECKOUT</h1>
        <p className="checkout-subtitle">Enter your destination address for official merchandise delivery</p>
      </div>

      <form onSubmit={handleSubmitOrder} className="checkout-grid">
        {/* SHIPPING FORM */}
        <div className="checkout-form-card">
          <h3>1. Customer & Shipping Address</h3>

          <div className="form-row">
            <div className="form-group flex-1">
              <label className="form-label">Recipient Full Name *</label>
              <input
                type="text"
                name="recipient_name"
                className="form-input"
                value={formData.recipient_name}
                onChange={handleChange}
                placeholder="e.g. Bayu Pratama"
                required
              />
            </div>
            <div className="form-group flex-1">
              <label className="form-label">Phone / WhatsApp *</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 081234567890"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Street Address *</label>
            <textarea
              name="address"
              className="form-input textarea-input"
              rows={3}
              value={formData.address}
              onChange={handleChange}
              placeholder="Jalan, Nomor Rumah, RT/RW, Kelurahan, Kecamatan"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label className="form-label">City / Regency *</label>
              <input
                type="text"
                name="city"
                className="form-input"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group flex-1">
              <label className="form-label">Province *</label>
              <input
                type="text"
                name="province"
                className="form-input"
                value={formData.province}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group" style={{ width: '130px' }}>
              <label className="form-label">Postal Code</label>
              <input
                type="text"
                name="postal_code"
                className="form-input"
                value={formData.postal_code}
                onChange={handleChange}
                placeholder="12340"
              />
            </div>
          </div>

          <div className="form-divider"></div>

          <h3>2. Shipping Courier</h3>
          <div className="courier-selector">
            <label className={`courier-option ${formData.courier === 'JNE Regular' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="courier"
                value="JNE Regular"
                checked={formData.courier === 'JNE Regular'}
                onChange={handleChange}
              />
              <div className="courier-info">
                <strong>JNE Regular (2-3 days)</strong>
                <span>Standard nationwide coverage</span>
              </div>
              <span className="courier-cost">Rp 25.000</span>
            </label>

            <label className={`courier-option ${formData.courier === 'SiCepat BEST' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="courier"
                value="SiCepat BEST"
                checked={formData.courier === 'SiCepat BEST'}
                onChange={handleChange}
              />
              <div className="courier-info">
                <strong>SiCepat BEST Express (1-2 days)</strong>
                <span>Priority rapid delivery</span>
              </div>
              <span className="courier-cost">Rp 40.000</span>
            </label>
          </div>

          <div className="form-group" style={{ marginTop: '20px' }}>
            <label className="form-label">Order Notes (Optional)</label>
            <input
              type="text"
              name="notes"
              className="form-input"
              value={formData.notes}
              onChange={handleChange}
              placeholder="e.g. Leave with security guard"
            />
          </div>
        </div>

        {/* ORDER REVIEW & PAYMENT */}
        <div className="checkout-summary-card">
          <h3>Order Review</h3>

          <div className="checkout-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout-item-row">
                <img
                  src={item.products?.image_url || 'https://placehold.co/80x80/1C1C1C/777?text=Item'}
                  alt={item.products?.name}
                />
                <div className="checkout-item-details">
                  <h4>{item.products?.name}</h4>
                  <span className="checkout-item-meta">
                    Size: {item.product_variants?.size} × {item.quantity}
                  </span>
                </div>
                <div className="checkout-item-price">
                  {formatPrice((item.products?.price || 0) * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="summary-breakdown">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping Fee ({formData.courier})</span>
              <span>{formatPrice(shippingCost)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total Payment</span>
              <span className="total-amount">{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <div className="payment-method-box">
            <div className="method-label">Payment Method:</div>
            <div className="method-selected">
              <strong>Manual Bank Transfer</strong>
              <span>BCA / Mandiri payment details on next screen</span>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg place-order-btn"
            disabled={submitting}
          >
            {submitting ? 'Creating Order...' : 'Place Order & Pay'} <ArrowRight size={18} />
          </button>

          <p className="checkout-notice">
            By placing this order you agree to our terms of underground merchandise release and policy.
          </p>
        </div>
      </form>
    </div>
  );
}
