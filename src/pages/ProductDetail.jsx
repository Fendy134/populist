import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ChevronLeft, Truck, ShieldCheck, Check, AlertCircle } from 'lucide-react';
import { productService } from '../services/productService';
import { getProductImages } from '../services/imageHelper';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [images, setImages] = useState([]);
  const [activeImage, setActiveImage] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      try {
        const { data, error } = await productService.getBySlug(slug);
        if (error || !data) {
          navigate('/shop');
          return;
        }
        setProduct(data);
        const parsedImages = getProductImages(data);
        setImages(parsedImages);
        setActiveImage(parsedImages[0] || '');

        if (data.product_variants && data.product_variants.length > 0) {
          const inStock = data.product_variants.find(v => v.stock > 0);
          setSelectedVariant(inStock || data.product_variants[0]);
        }
        if (data.bands?.slug) {
          const related = await productService.getByBand(data.bands.slug, 4);
          setRelatedProducts((related.data || []).filter(p => p.id !== data.id));
        }
      } catch (err) {
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug, navigate]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price || 0);
  };

  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    setAddingToCart(true);
    await addToCart(product.id, selectedVariant.id, quantity);
    setAddingToCart(false);
  };

  if (loading) {
    return <div className="loading-spinner" style={{ minHeight: '60vh' }} />;
  }

  if (!product) return null;

  const totalStock = product.product_variants?.reduce((s, v) => s + (v.stock || 0), 0) || 0;
  const currentVariantStock = selectedVariant?.stock || 0;

  return (
    <div className="product-detail-page container">
      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <Link to="/"><ChevronLeft size={16} /> Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <Link to={`/shop?band=${product.bands?.slug}`}>{product.bands?.name}</Link>
        <span>/</span>
        <span className="current">{product.name}</span>
      </div>

      <div className="product-main-grid">
        {/* PRODUCT GALLERY */}
        <div className="product-gallery">
          <div className="main-image-container">
            <img
              src={activeImage || images[0] || 'https://placehold.co/600x600/FFFFFF/111?text=No+Image'}
              alt={product.name}
            />
            {totalStock === 0 && (
              <div className="sold-out-badge">SOLD OUT</div>
            )}
          </div>

          {/* MULTI-IMAGE THUMBNAILS STRIP */}
          {images.length > 1 && (
            <div className="product-thumbnails-row">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`product-thumb-item ${activeImage === imgUrl ? 'active' : ''}`}
                  onClick={() => setActiveImage(imgUrl)}
                >
                  <img src={imgUrl} alt={`${product.name} thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* PRODUCT INFO */}
        <div className="product-meta">
          <Link to={`/shop?band=${product.bands?.slug}`} className="meta-band-tag">
            {product.bands?.name}
          </Link>
          <h1 className="meta-title">{product.name}</h1>
          <div className="meta-price">{formatPrice(product.price)}</div>

          {/* SIZES */}
          <div className="variants-section">
            <div className="variants-header">
              <label>Select Size:</label>
              <span className="stock-hint">
                {currentVariantStock > 0 ? (
                  <span className="text-in-stock"><Check size={14} /> In Stock ({currentVariantStock} left)</span>
                ) : (
                  <span className="text-out-of-stock"><AlertCircle size={14} /> Out of Stock</span>
                )}
              </span>
            </div>

            <div className="size-buttons">
              {product.product_variants?.map((v) => (
                <button
                  key={v.id}
                  className={`size-btn ${selectedVariant?.id === v.id ? 'active' : ''} ${v.stock === 0 ? 'disabled' : ''}`}
                  onClick={() => {
                    setSelectedVariant(v);
                    setQuantity(1);
                  }}
                  disabled={v.stock === 0}
                >
                  {v.size}
                </button>
              ))}
            </div>
          </div>

          {/* QUANTITY & ADD TO CART */}
          <div className="purchase-controls">
            <div className="quantity-selector">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1 || currentVariantStock === 0}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(currentVariantStock, quantity + 1))}
                disabled={quantity >= currentVariantStock || currentVariantStock === 0}
              >
                +
              </button>
            </div>

            <button
              className="btn btn-primary add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={addingToCart || currentVariantStock === 0}
            >
              <ShoppingBag size={18} />
              {currentVariantStock === 0 ? 'Sold Out' : addingToCart ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>

          {/* DESCRIPTION */}
          <div className="product-desc-box">
            <h3>Description & Details</h3>
            <p>{product.description || 'Official band merchandise printed on 100% heavyweight premium cotton. Double needle stitching, pre-shrunk fabric.'}</p>
            <ul>
              <li>100% Premium Heavyweight Cotton (24s)</li>
              <li>Official Licensed Merch</li>
              <li>High-density plastisol screen print</li>
              <li>Regular Streetwear Fit</li>
            </ul>
          </div>

          {/* PERKS */}
          <div className="perks-list">
            <div className="perk-item">
              <Truck size={18} />
              <span>Ships within 24-48 hours via JNE / SiCepat</span>
            </div>
            <div className="perk-item">
              <ShieldCheck size={18} />
              <span>100% Authentic Merchandise Guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="section related-section">
          <h2 className="section-title">MORE FROM {product.bands?.name?.toUpperCase()}</h2>
          <div className="product-grid" style={{ marginTop: '24px' }}>
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
