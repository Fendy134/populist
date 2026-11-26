import { Link } from 'react-router-dom';
import './Footer.css';

// SVG ICONS FOR BRANDED CHANNELS
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.27 6.27 0 0 0 1.86-4.49V8.78a8.2 8.2 0 0 0 4.91 1.62V6.95a4.86 4.86 0 0 1-1-.26z" />
    </svg>
  );
}

function ShopeeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M19.8 8.4h-3.1C16.3 5.3 14.4 3 12 3S7.7 5.3 7.3 8.4H4.2c-.7 0-1.2.6-1.2 1.3l1.5 10.5c.1.7.7 1.2 1.4 1.2h12.2c.7 0 1.3-.5 1.4-1.2l1.5-10.5c.1-.7-.5-1.3-1.2-1.3zM12 4.8c1.3 0 2.5 1.5 2.7 3.6H9.3c.2-2.1 1.4-3.6 2.7-3.6zm1.9 10.2c-.4.5-1 .8-1.7.9v1.2h-1v-1.2c-.9-.1-1.6-.4-2-.9l.8-.8c.4.4.8.6 1.3.7.6.1 1.1-.1 1.3-.4.2-.3.1-.7-.3-.9l-1.1-.4c-.9-.3-1.5-.9-1.4-1.7.1-.8.8-1.4 1.7-1.5V9.4h1v1.1c.8.1 1.4.3 1.8.7l-.7.8c-.3-.3-.7-.5-1.1-.6-.6-.1-1.1.1-1.3.4-.2.3-.1.6.3.8l1.1.4c1 .4 1.6 1 1.5 1.8 0 .5-.2 1-.7 1.4z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.35C9.35 7.35 9.06 7.42 8.81 7.69C8.56 7.96 7.85 8.62 7.85 9.97C7.85 11.32 8.83 12.63 8.97 12.81C9.11 12.99 10.9 15.75 13.64 16.93C14.29 17.21 14.8 17.38 15.19 17.51C15.85 17.72 16.45 17.69 16.92 17.62C17.45 17.54 18.54 16.96 18.77 16.32C19 15.68 19 15.14 18.93 15.03C18.86 14.92 18.67 14.85 18.39 14.71C18.11 14.57 16.74 13.9 16.48 13.81C16.23 13.72 16.05 13.67 15.87 13.95C15.69 14.22 15.17 14.85 15.01 15.03C14.86 15.21 14.7 15.23 14.42 15.09C14.14 14.95 13.25 14.66 12.19 13.71C11.37 12.97 10.82 12.06 10.66 11.79C10.5 11.51 10.64 11.36 10.78 11.22C10.91 11.09 11.07 10.88 11.21 10.72C11.35 10.56 11.4 10.45 11.49 10.27C11.58 10.09 11.54 9.93 11.47 9.79C11.4 9.66 10.84 8.28 10.61 7.73C10.39 7.2 10.16 7.27 10 7.26C9.84 7.26 9.69 7.35 9.53 7.35Z" />
    </svg>
  );
}

export default function Footer() {
  const instagramUrl = "https://www.instagram.com/populist._?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==";
  const whatsappUrl = "https://wa.me/62895385043701";
  const tiktokUrl = "https://www.tiktok.com/@populist_?_r=1&_t=ZS-9Bj6EJQjBxu";
  const shopeeUrl = "https://shopee.co.id/populiststuff";

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* BRAND BIO & ICON ROW */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-populist">POPULIST</span>
              <span className="logo-merch">MERCH</span>
            </Link>
            <p className="footer-tagline">
              WEAR THE SOUND. REPRESENT THE SCENE.
            </p>
            <div className="footer-social">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram @populist._"
                className="social-btn instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={tiktokUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                title="TikTok @populist_"
                className="social-btn tiktok"
              >
                <TikTokIcon />
              </a>
              <a
                href={shopeeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Shopee Store"
                title="Shopee populiststuff"
                className="social-btn shopee"
              >
                <ShopeeIcon />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp CS"
                title="WhatsApp CS (+62 895-3850-43701)"
                className="social-btn whatsapp"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* SHOP LINKS */}
          <div className="footer-links">
            <h4>Catalog</h4>
            <Link to="/shop?category=t-shirts">T-Shirts</Link>
            <Link to="/shop?category=hoodies">Hoodies</Link>
            <Link to="/shop?category=tote-bags">Tote Bags</Link>
            <Link to="/shop?category=posters">Posters</Link>
            <Link to="/shop?category=accessories">Accessories</Link>
          </div>

          {/* BANDS */}
          <div className="footer-links">
            <h4>Artists</h4>
            <Link to="/bands">All Bands</Link>
            <Link to="/shop?band=hindia">Hindia</Link>
            <Link to="/shop?band=fourtwnty">Fourtwnty</Link>
            <Link to="/shop?band=feast">.Feast</Link>
            <Link to="/shop?band=the-adams">The Adams</Link>
            <Link to="/shop?band=perunggu">Perunggu</Link>
          </div>

          {/* OFFICIAL STORES & SOCIALS */}
          <div className="footer-links">
            <h4>Official Links</h4>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="highlight-link">
              Instagram: @populist._
            </a>
            <a href={tiktokUrl} target="_blank" rel="noreferrer" className="highlight-link">
              TikTok: @populist_
            </a>
            <a href={shopeeUrl} target="_blank" rel="noreferrer" className="highlight-link shopee-text">
              Shopee: populiststuff
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="highlight-link wa-text">
              WA: +62 895-3850-43701
            </a>
          </div>

          {/* CUSTOMER CARE */}
          <div className="footer-links">
            <h4>Account & Help</h4>
            <Link to="/profile">My Profile</Link>
            <Link to="/orders">Order History</Link>
            <Link to="/cart">Shopping Cart</Link>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              Contact Support
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} POPULIST MERCH. All rights reserved.</p>
          <p>Indonesian Independent Band Merchandise Platform.</p>
        </div>
      </div>
    </footer>
  );
}
