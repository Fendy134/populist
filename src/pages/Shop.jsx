import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import './Shop.css';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [bands, setBands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const selectedCategory = searchParams.get('category') || '';
  const selectedBand = searchParams.get('band') || '';
  const searchQuery = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || 'newest';

  useEffect(() => {
    async function fetchMetadata() {
      const [catRes, bandRes] = await Promise.all([
        productService.getCategories(),
        productService.getBands()
      ]);
      setCategories(catRes.data || []);
      setBands(bandRes.data || []);
    }
    fetchMetadata();
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const res = await productService.getAll({
          category: selectedCategory,
          band: selectedBand,
          search: searchQuery,
          sort: sortBy,
          limit: 36
        });
        setProducts(res.data || []);
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [selectedCategory, selectedBand, searchQuery, sortBy]);

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete('page');
    setSearchParams(params);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="shop-page container">
      {/* MOBILE FILTER TOGGLE */}
      <div className="shop-mobile-bar">
        <h2 className="shop-mobile-title">SHOP</h2>
        <button 
          className="btn btn-secondary btn-sm mobile-filter-btn"
          onClick={() => setFilterDrawerOpen(!filterDrawerOpen)}
        >
          <SlidersHorizontal size={14} /> Filters
        </button>
      </div>

      <div className="shop-layout">
        {/* SIDEBAR NAVIGATION (MATERNAL DISASTER STYLE) */}
        <aside className={`shop-sidebar ${filterDrawerOpen ? 'drawer-open' : ''}`}>
          <div className="sidebar-header">
            <h3>SHOP</h3>
            <button className="close-drawer" onClick={() => setFilterDrawerOpen(false)}>
              <X size={20} />
            </button>
          </div>

          {/* MAIN SECTION TITLE */}
          <div className="sidebar-main-title">
            <span>SHOP</span>
          </div>

          {/* SEARCH INPUT (WHITE PILL) */}
          <div className="maternal-search-box">
            <Search size={16} className="maternal-search-icon" />
            <input
              type="text"
              placeholder="Search Merchandise..."
              value={searchQuery}
              onChange={(e) => updateFilter('search', e.target.value)}
            />
            {searchQuery && (
              <X size={14} className="clear-search" onClick={() => updateFilter('search', '')} />
            )}
          </div>

          {/* CATEGORIES MENU */}
          <div className="sidebar-group">
            <div className="group-title">CATEGORIES</div>
            <div className="group-links">
              <button
                className={`sidebar-link ${!selectedCategory ? 'active' : ''}`}
                onClick={() => updateFilter('category', '')}
              >
                ALL CATEGORIES
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  className={`sidebar-link ${selectedCategory === c.slug ? 'active' : ''}`}
                  onClick={() => updateFilter('category', c.slug)}
                >
                  {c.name.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {(selectedCategory || searchQuery) && (
            <button className="btn-reset-filters" onClick={clearAllFilters}>
              RESET FILTERS
            </button>
          )}
        </aside>

        {/* 4-COLUMN PRODUCT GRID CONTENT */}
        <div className="shop-content">
          {loading ? (
            <div className="loading-spinner" />
          ) : products.length > 0 ? (
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>NO PRODUCTS FOUND</h3>
              <p>Try modifying your filters or searching another keyword.</p>
              <button className="btn btn-secondary" onClick={clearAllFilters}>
                RESET FILTERS
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
