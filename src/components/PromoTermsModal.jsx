import { useEffect, useId, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { PROMO_CONFIG, getPromoTermsList } from '../config/promoConfig';
import './PromoTermsModal.css';

export default function PromoTermsModal({
  isOpen,
  onClose,
  triggerRef,
  config = PROMO_CONFIG,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const navigate = useNavigate();
  const titleId = useId();

  const termsList = getPromoTermsList(config);

  // Sinkronkan state isOpen dengan native <dialog> top-layer (.showModal / .close)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      // Pindahkan fokus ke tombol tutup saat modal dibuka
      closeBtnRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss (klik area overlay/backdrop) untuk browser yang belum mendukung <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if ('closedBy' in HTMLDialogElement.prototype) {
      return undefined;
    }

    const isOutsideDialog = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (event) => {
      pressedOutside = isOutsideDialog(event);
    };

    const handlePointerUp = (event) => {
      if (pressedOutside && isOutsideDialog(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleDialogClose = () => {
    onClose?.();
    // Kembalikan fokus ke kartu pemicu setelah modal ditutup
    requestAnimationFrame(() => {
      triggerRef?.current?.focus();
    });
  };

  const handleShopCollection = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose?.();
    }
    navigate(config.collectionPath || '/shop');
  };

  return (
    <dialog
      ref={dialogRef}
      className="promo-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      closedby="any"
      onClose={handleDialogClose}
    >
      <div className="promo-modal-header">
        <div className="promo-modal-heading-group">
          <span className="promo-modal-badge">{config.modal.badge}</span>
          <h1 id={titleId} className="promo-modal-title">
            {config.modal.title}
          </h1>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          className="promo-modal-close"
          onClick={() => dialogRef.current?.close()}
          aria-label="Tutup modal syarat dan ketentuan"
          autoFocus
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="promo-modal-body">
        {/* Bagian CARA DAPETINNYA */}
        <section className="promo-modal-section" aria-label={config.modal.stepsHeading}>
          <h2 className="promo-modal-section-title">{config.modal.stepsHeading}</h2>
          <div className="promo-steps-grid">
            {config.modal.steps.map((step) => (
              <div key={step.marker} className="promo-step-card">
                <span className="promo-step-marker" aria-hidden="true">
                  {step.marker}
                </span>
                <p className="promo-step-text">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bagian KETENTUAN */}
        <section className="promo-modal-section" aria-label={config.modal.termsHeading}>
          <h2 className="promo-modal-section-title">{config.modal.termsHeading}</h2>
          <ol className="promo-terms-list">
            {termsList.map((term, index) => (
              <li key={index}>{term}</li>
            ))}
          </ol>
        </section>

        <div className="promo-modal-actions">
          <button
            type="button"
            className="promo-shop-btn"
            onClick={handleShopCollection}
          >
            {config.modal.shopButtonText}
          </button>
        </div>
      </div>
    </dialog>
  );
}
