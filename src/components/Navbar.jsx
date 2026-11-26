import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, Search, LogOut, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, signOut, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
      setMenuOpen(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="navbar">
        <div className="navbar-container container">
          {/* LEFT NAV LINKS */}
          <div className={`navbar-links-left ${menuOpen ? 'active' : ''}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>HOME</Link>
            <Link to="/shop" onClick={() => setMenuOpen(false)}>SHOP</Link>
            <Link to="/bands" onClick={() => setMenuOpen(false)}>BANDS</Link>
          </div>

          {/* CENTER BRAND LOGO WITH TAGLINE */}
          <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
            <span className="logo-symbol">POPULIST</span>
            <span className="logo-subline">WEAR THE SOUND. REPRESENT THE SCENE.</span>
          </Link>

          {/* RIGHT NAV ACTIONS */}
          <div className="navbar-links-right">
            <Link to="/bands" className="nav-desktop-link">ABOUT</Link>
            {isAdmin && (
              <Link to="/admin" className="nav-desktop-link admin-pill">ADMIN</Link>
            )}

            <button
              className="nav-icon-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              title="Search"
            >
              <Search size={18} />
            </button>

            {user ? (
              <>
                <Link to="/profile" className="nav-icon-btn" title="Profile">
                  <User size={18} />
                </Link>
                <button className="nav-icon-btn" onClick={handleSignOut} title="Sign Out">
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <Link to="/login" className="nav-login-link">
                LOGIN
              </Link>
            )}

            {/* CART ICON WITH COUNTER */}
            <Link to="/cart" className="nav-icon-btn cart-btn" title="Cart">
              <ShoppingBag size={18} />
              <span className="cart-badge-text">{cartCount || 0}</span>
            </Link>

            <span className="currency-tag">IDR</span>

            {/* MOBILE HAMBURGER */}
            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* SEARCH BAR DROPDOWN */}
        {searchOpen && (
          <div className="search-bar">
            <form onSubmit={handleSearch} className="container search-form">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search merchandise, bands, category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="button" className="search-close" onClick={() => setSearchOpen(false)}>
                <X size={18} />
              </button>
            </form>
          </div>
        )}
      </nav>
    </header>
  );
}
