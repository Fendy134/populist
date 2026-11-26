import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Music, ArrowRight, Disc } from 'lucide-react';
import { productService } from '../services/productService';
import './Bands.css';

export default function Bands() {
  const [bands, setBands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBands() {
      setLoading(true);
      try {
        const res = await productService.getBands();
        setBands(res.data || []);
      } catch (err) {
        console.error('Error loading bands:', err);
      } finally {
        setLoading(false);
      }
    }
    loadBands();
  }, []);

  return (
    <div className="bands-page container">
      <div className="page-header">
        <div className="bands-badge">
          <Disc size={16} /> 100% ORIGINAL INDONESIAN INDIE & UNDERGROUND
        </div>
        <h1>THE BANDS & RECORD LABELS</h1>
        <p className="bands-subtitle">
          POPULIST adalah independent retailer & consignment store terpercaya. Kami bukan web resmi band, namun seluruh merchandise yang kami kurasi dijamin 100% ORIGINAL langsung dari rilisan resmi band, label independen (Grimloc, Jrny Records), dan movement musik lokal.
        </p>
      </div>

      {loading ? (
        <div className="loading-spinner" />
      ) : bands.length > 0 ? (
        <div className="bands-full-grid">
          {bands.map((band) => (
            <div key={band.id} className="band-profile-card">
              <div className="band-profile-img">
                <img
                  src={band.image_url || 'https://placehold.co/600x400/1C1C1C/777?text=Band'}
                  alt={band.name}
                />
                <div className="band-overlay">
                  <Link to={`/shop?band=${band.slug}`} className="btn btn-primary btn-sm">
                    View Catalog <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
              <div className="band-profile-info">
                <h2>{band.name}</h2>
                <p>{band.description || 'Indonesian independent band championing raw alternative sounds and grassroots spirit.'}</p>
                <div className="band-profile-footer">
                  <Link to={`/shop?band=${band.slug}`} className="explore-band-link">
                    Explore Merch Lineup &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No bands registered yet</h3>
          <p>Check back soon for new artist announcements.</p>
        </div>
      )}
    </div>
  );
}
