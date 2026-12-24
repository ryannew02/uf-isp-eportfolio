import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Palette, X } from 'lucide-react';
import type { GalleryItem } from '../data/portfolioContent';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null);
  const current = items[activeIndex];

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % items.length);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (!current) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing gallery frame ${activeIndex + 1} of ${items.length}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 48) {
          if (delta > 0) handlePrev();
          else handleNext();
        }
      }}
    >
      <div className="lightbox-shell">
        <div className="lightbox-topbar">
          <span className="lightbox-counter">
            {current.figure} · {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="lightbox-icon-btn"
            aria-label="Close lightbox"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox-stage">
          {items.length > 1 && (
            <button
              type="button"
              className="lightbox-icon-btn"
              aria-label="Previous gallery item"
              onClick={handlePrev}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}

          <div className="lightbox-media-box">
            {current.type === 'video' ? (
              <video src={current.src} poster={current.poster} controls playsInline />
            ) : (
              <img src={current.src} alt={current.alt} />
            )}
          </div>

          {items.length > 1 && (
            <button
              type="button"
              className="lightbox-icon-btn"
              aria-label="Next gallery item"
              onClick={handleNext}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="lightbox-footer-row">
          <div className="lightbox-caption-wrap">
            <span className="lightbox-location">
              <MapPin size={12} aria-hidden="true" />
              <span>
                {current.location} · {current.date}
              </span>
            </span>
            <p className="lightbox-caption-text">{current.caption}</p>
            {current.artistCredit && (
              <span className="lightbox-credit">
                <Palette size={12} aria-hidden="true" />
                <span>{current.artistCredit}</span>
              </span>
            )}
          </div>

          {items.length > 1 && (
            <div className="lightbox-filmstrip" aria-label="Gallery filmstrip">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`filmstrip-thumb ${idx === activeIndex ? 'active' : ''}`}
                  aria-label={`Jump to ${item.figure}: ${item.location}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  onClick={() => onChangeIndex(idx)}
                >
                  <img
                    src={item.type === 'video' ? item.poster || item.src : item.src}
                    alt=""
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
