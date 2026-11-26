import { Link } from 'react-router-dom';
import { getProductImages } from '../services/imageHelper';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const totalStock = product.product_variants?.reduce(
    (sum, v) => sum + (v.stock || 0), 0
  ) || 0;

  const images = getProductImages(product);
  const coverImage = images[0] || 'https://placehold.co/400x400/FFFFFF/111111?text=Merch';

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <Link to={`/product/${product.slug}`} className="product-card">
      <div className="product-card-image">
        <img
          src={coverImage}
          alt={product.name}
          loading="lazy"
        />
        {totalStock === 0 && (
          <div className="product-card-soldout">SOLD OUT</div>
        )}
      </div>
      <div className="product-card-info">
        <h3 className="product-card-name">{product.name}</h3>
        <span className="product-card-price">{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
