import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Disc, ShieldCheck, Truck } from 'lucide-react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import PromoBannerCard from '../components/PromoBannerCard';
import PromoTermsModal from '../components/PromoTermsModal';
import sajakUsangImg from '../assets/featured-sajak-usang.jpg';
import './Home.css';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [bands, setBands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promoModalOpen, setPromoModalOpen] = useState(false);
  const promoCardRef = useRef(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [prodRes, catRes, bandRes] = await Promise.all([
          productService.getFeatured(8),
          productService.getCategories(),
          productService.getBands()
        ]);
        setFeaturedProducts(prodRes.data || []);
        setCategories(catRes.data || []);
        setBands(bandRes.data || []);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="home-page">
      {/* HERO TAGLINE BANNER (ORIGINAL ICONIC TAGLINE) */}
      <section className="hero-tagline-section">
        <div className="container hero-tagline-container">
          <div className="hero-badge">
            <Flame size={14} /> INDONESIAN INDIE UNDERGROUND MERCH
          </div>
          <h1 className="hero-title">
            WEAR THE SOUND.<br />
            <span>REPRESENT THE SCENE.</span>
          </h1>
          <p className="hero-subtitle">
            Curated authentic merchandise from The Cloves and the Tobacco, Efek Rumah Kaca, Grimloc Records, Perunggu, Over Distortion, Negatifa, and the underground scene.
            Independent consignment distro — 100% guaranteed original.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary btn-lg">
              Explore Collection <ArrowRight size={16} />
            </Link>
            <Link to="/bands" className="btn btn-secondary btn-lg">
              View All Bands
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED EDITORIAL SECTION (MATERNAL DISASTER STYLE) */}
      <section className="featured-header-section container">
        <div className="maternal-section-title">
          <span>FEATURED ARCHIVE</span>
          <Link to="/shop" className="title-view-all">ALL COLLECTIONS &rarr;</Link>
        </div>

        {/* EDITORIAL PHOTO TILES / LOOKBOOK BANNERS */}
        <div className="editorial-mosaic">
          {/* TILE 1: ARTWORK / GRAPHIC */}
          <Link to="/shop" className="mosaic-tile tile-graphic">
            <div className="tile-inner">
              <div className="tile-grid-bg"></div>
              <div className="tile-brand-mark">
                <span className="tile-crest">POPULIST MERCH</span>
                <h2 className="tile-heavy-text">UNREST</h2>
                <span className="tile-sub">WEAR THE SOUND • ARCHIVE COLLECTION</span>
              </div>
            </div>
          </Link>

          {/* TILE 2: KARTU PENGUMUMAN PROMO LOYALTY REWARD */}
          <PromoBannerCard
            ref={promoCardRef}
            onClick={() => setPromoModalOpen(true)}
          />

          {/* TILE 3: THE CLOVES & THE TOBACCO - SAJAK USANG */}
          <Link to="/shop?band=the-cloves-and-the-tobacco" className="mosaic-tile tile-band">
            <img 
              src={sajakUsangImg} 
              alt="The Cloves and the Tobacco - Sajak Usang Kelas Pekerja" 
            />
            <div className="tile-overlay-tag">
              <span>THE CLOVES & THE TOBACCO</span>
            </div>
          </Link>

          {/* TILE 4: STREETWEAR MODEL (DI BAWAH) */}
          <Link to="/shop?category=t-shirts" className="mosaic-tile tile-acc tile-streetwear">
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80" 
              alt="Streetwear Lookbook" 
            />
            <div className="tile-overlay-text">
              <h3>POPULIST MERCH × INDIE SCENE</h3>
              <p>CHAOS THROUGH THE PRIMORDIAL VEINS</p>
            </div>
          </Link>
        </div>
      </section>

      {/* LATEST MERCH DROPS (WHITE TILES ON RED) */}
      <section className="section container drops-section">
        <div className="maternal-section-title">
          <span>LATEST RELEASES</span>
          <Link to="/shop" className="title-view-all">VIEW CATALOG ({featuredProducts.length}) &rarr;</Link>
        </div>

        {loading ? (
          <div className="loading-spinner" />
        ) : featuredProducts.length > 0 ? (
          <div className="product-grid">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No products featured yet.</p>
            <Link to="/shop" className="btn btn-primary">Browse Shop</Link>
          </div>
        )}
      </section>

      {/* CATEGORIES SECTION */}
      <section className="section container">
        <div className="maternal-section-title">
          <span>CURATED CATEGORIES</span>
        </div>
        <div className="categories-pill-row">
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              to={`/shop?category=${cat.slug}`}
              className="category-maternal-card"
            >
              <span>{cat.name.toUpperCase()}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* MODAL SYARAT & KETENTUAN PROMO */}
      <PromoTermsModal
        isOpen={promoModalOpen}
        onClose={() => setPromoModalOpen(false)}
        triggerRef={promoCardRef}
      />
    </div>
  );
}
