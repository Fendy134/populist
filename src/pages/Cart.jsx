import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

export default function Cart() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, loading } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price || 0);
  };

  if (loading) {
    return <div className="loading-spinner" style={{ minHeight: '60vh' }} />;
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container empty-cart-view">
        <div className="empty-cart-icon">
          <ShoppingBag size={48} />
        </div>
        <h2>YOUR CART IS EMPTY</h2>
        <p>Looks like you haven't added any band merchandise yet.</p>
        <Link to="/shop" className="btn btn-primary btn-lg">
          Start Shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <div className="page-header">
        <h1>SHOPPING CART</h1>
        <p className="cart-subtitle">Review your items before proceeding to checkout</p>
      </div>

      <div className="cart-layout">
        {/* ITEMS LIST */}
        <div className="cart-items-wrapper">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Size</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => {
                const product = item.products;
                const variant = item.product_variants;
                const itemSubtotal = (product?.price || 0) * item.quantity;
                return (
                  <tr key={item.id} className="cart-row">
                    <td className="item-col">
                      <div className="cart-product-thumb">
                        <img
                          src={product?.image_url || 'https://placehold.co/100x100/1C1C1C/777?text=Item'}
                          alt={product?.name}
                        />
                      </div>
                      <div className="cart-product-details">
                        <h4>{product?.name}</h4>
                        <span className="cart-product-sku">SKU: {variant?.sku || 'N/A'}</span>
                      </div>
                    </td>
                    <td>
                      <span className="size-badge">{variant?.size}</span>
                    </td>
                    <td>{formatPrice(product?.price)}</td>
                    <td>
                      <div className="cart-qty-ctrl">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= (variant?.stock || 99)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="subtotal-cell">{formatPrice(itemSubtotal)}</td>
                    <td>
                      <button
                        className="remove-item-btn"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="cart-actions-row">
            <Link to="/shop" className="btn btn-secondary">
              &larr; Continue Shopping
            </Link>
          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="cart-summary-card">
          <h3>ORDER SUMMARY</h3>
          <div className="summary-line">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-line">
            <span>Estimated Shipping</span>
            <span className="shipping-hint">Calculated at checkout</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-total">
            <span>Total</span>
            <span className="total-amount">{formatPrice(cartTotal)}</span>
          </div>

          <button
            className="btn btn-primary btn-lg checkout-btn"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout <ArrowRight size={18} />
          </button>

          <div className="secure-checkout-badge">
            <ShieldCheck size={16} />
            <span>Encrypted Checkout & Manual Bank Verification</span>
          </div>
        </div>
      </div>
    </div>
  );
}
