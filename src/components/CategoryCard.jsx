import { Link } from 'react-router-dom';
import './CategoryCard.css';

const categoryImages = {
  't-shirts': 'https://placehold.co/400x300/1C1C1C/F2F0EB?text=T-Shirts',
  'hoodies': 'https://placehold.co/400x300/1C1C1C/F2F0EB?text=Hoodies',
  'tote-bags': 'https://placehold.co/400x300/1C1C1C/F2F0EB?text=Tote+Bags',
  'posters': 'https://placehold.co/400x300/1C1C1C/F2F0EB?text=Posters',
  'accessories': 'https://placehold.co/400x300/1C1C1C/F2F0EB?text=Accessories',
};

export default function CategoryCard({ category }) {
  const imgSrc = categoryImages[category.slug] ||
    `https://placehold.co/400x300/1C1C1C/F2F0EB?text=${encodeURIComponent(category.name)}`;

  return (
    <Link to={`/shop?category=${category.slug}`} className="category-card">
      <div className="category-card-image">
        <img src={imgSrc} alt={category.name} loading="lazy" />
      </div>
      <div className="category-card-info">
        <h3>{category.name}</h3>
      </div>
    </Link>
  );
}
