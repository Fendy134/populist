import { forwardRef } from 'react';
import { PROMO_CONFIG } from '../config/promoConfig';
import './PromoBannerCard.css';

function PromoTicketIllustration({ ticket }) {
  return (
    <div className="promo-ticket-wrap" aria-hidden="true">
      <svg
        className="promo-ticket-svg"
        viewBox="0 0 250 116"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="promoTicketBg" x1="0" y1="0" x2="250" y2="116" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1b542f" />
            <stop offset="55%" stopColor="#123a20" />
            <stop offset="100%" stopColor="#0c2615" />
          </linearGradient>
        </defs>

        {/* Bentuk dasar tiket dengan lekukan setengah lingkaran kiri & kanan */}
        <path
          d="M 10,6 H 240 A 4,4 0 0 1 244,10 V 45 A 13,13 0 0 0 244,71 V 106 A 4,4 0 0 1 240,110 H 10 A 4,4 0 0 1 6,106 V 71 A 13,13 0 0 0 6,45 V 10 A 4,4 0 0 1 10,6 Z"
          fill="url(#promoTicketBg)"
          stroke="#2fbf5b"
          strokeWidth="1.5"
        />

        {/* Bingkai garis tipis di dalam tiket */}
        <path
          d="M 15,12 H 168 V 104 H 15 V 74 A 16,16 0 0 0 15,42 Z"
          stroke="rgba(243, 235, 216, 0.22)"
          strokeWidth="1"
          fill="none"
        />

        {/* Garis perforasi putus-putus pemisah stub */}
        <line
          x1="176"
          y1="10"
          x2="176"
          y2="106"
          stroke="#2fbf5b"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          strokeOpacity="0.8"
        />

        {/* Teks sisi kiri tiket */}
        <text
          x="26"
          y="31"
          fill="#a9eec0"
          fontSize="8.5"
          fontWeight="800"
          letterSpacing="1.8"
          fontFamily="Inter, sans-serif"
        >
          {ticket.topLabel}
        </text>

        <text
          x="26"
          y="55"
          fill="#f5eedc"
          fontSize="20"
          fontWeight="400"
          letterSpacing="1"
          fontFamily="Anton, 'Bebas Neue', sans-serif"
        >
          {ticket.mainTitleTop}
        </text>

        <text
          x="26"
          y="76"
          fill="#f5eedc"
          fontSize="16"
          fontWeight="400"
          letterSpacing="0.8"
          fontFamily="Anton, 'Bebas Neue', sans-serif"
        >
          {ticket.mainTitleBottom}
        </text>

        <text
          x="26"
          y="96"
          fill="#2fbf5b"
          fontSize="9"
          fontWeight="800"
          letterSpacing="2"
          fontFamily="Inter, sans-serif"
        >
          {ticket.bottomLabel}
        </text>

        {/* Sisi kanan (stub): Ikon Semanggi (Shamrock) warna krem */}
        <g transform="translate(208, 58)" fill="#f3ebd8">
          {/* Daun atas */}
          <path d="M 0,-3 C -5,-7 -8,-14 -4,-18 C -2,-20 0,-18 0,-16 C 0,-18 2,-20 4,-18 C 8,-14 5,-7 0,-3 Z" />
          {/* Daun kiri */}
          <path d="M -2,0 C -7,-4 -15,-7 -18,-3 C -20,-1 -18,1 -16,1 C -18,1 -20,3 -18,5 C -15,9 -7,5 -2,0 Z" />
          {/* Daun kanan */}
          <path d="M 2,0 C 7,-4 15,-7 18,-3 C 20,-1 18,1 16,1 C 18,1 20,3 18,5 C 15,9 7,5 2,0 Z" />
          {/* Batang */}
          <path
            d="M 0,1 C 0,9 2,15 6,19"
            stroke="#f3ebd8"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}

const PromoBannerCard = forwardRef(function PromoBannerCard({ onClick, config = PROMO_CONFIG }, ref) {
  const { card, targetPurchases, sampleProgressCount } = config;
  const markers = Array.from({ length: targetPurchases }, (_, index) => index < sampleProgressCount);

  return (
    <button
      ref={ref}
      type="button"
      className="mosaic-tile tile-lookbook promo-banner-card"
      onClick={onClick}
      aria-haspopup="dialog"
    >
      {/* Background layer terpisah agar pola tetap di dalam kartu sementara tiket bisa sedikit keluar tepi */}
      <div className="promo-card-bg" aria-hidden="true" />

      <div className="promo-card-content">
        <span className="promo-card-badge">{card.badge}</span>

        <h2 className="promo-card-title">
          <span>{card.titleLine1}</span>
          <span className="promo-title-highlight">{card.titleLine2}</span>
          <span>{card.titleLine3}</span>
        </h2>

        <p className="promo-card-desc">{card.description}</p>

        <div className="promo-progress-dots" aria-hidden="true">
          {markers.map((filled, idx) => (
            <span
              key={idx}
              className={`promo-dot ${filled ? 'is-filled' : ''}`}
            />
          ))}
        </div>

        <div className="promo-card-footer">
          <span className="promo-terms-cta">{card.ctaText}</span>
        </div>
      </div>

      <PromoTicketIllustration ticket={card.ticket} />
    </button>
  );
});

export default PromoBannerCard;
