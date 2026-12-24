import { useEffect, useMemo, useState } from 'react';
import { Download, Expand, FileText, MapPin, Palette, Play } from 'lucide-react';
import {
  ABOUT_CONTENT,
  SITE_META,
  type GalleryCategory,
  type GalleryItem,
} from '../data/portfolioContent';
import { LightboxModal } from '../components/LightboxModal';

type FilterKey = 'all' | GalleryCategory;

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Frames' },
  { key: 'community', label: 'Community & Team' },
  { key: 'murals', label: 'Street Art & Murals' },
  { key: 'landscapes', label: 'Landscapes' },
];

function computeMosaicSpans(items: GalleryItem[]): ('wide' | 'tall' | 'half' | 'full')[] {
  const spans: ('wide' | 'tall' | 'half' | 'full')[] = [];
  for (let i = 0; i < items.length; i += 2) {
    const first = items[i];
    const second = items[i + 1];
    if (!second) {
      spans.push('full');
      break;
    }
    if (first.orientation === 'landscape' && second.orientation === 'portrait') {
      spans.push('wide', 'tall');
    } else if (first.orientation === 'portrait' && second.orientation === 'landscape') {
      spans.push('tall', 'wide');
    } else {
      spans.push('half', 'half');
    }
  }
  return spans;
}

export function AboutPage() {
  const [resumeExists, setResumeExists] = useState<boolean | null>(null);
  const [showResumeFallback, setShowResumeFallback] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/resume-status')
      .then((res) => (res.ok ? res.json() : { available: false }))
      .then((data: { available?: boolean }) => {
        if (active) setResumeExists(Boolean(data?.available));
      })
      .catch(() => {
        if (active) setResumeExists(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return ABOUT_CONTENT.gallery.items;
    return ABOUT_CONTENT.gallery.items.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const tileSpans = useMemo(() => computeMosaicSpans(filteredItems), [filteredItems]);

  return (
    <>
      <section className="page-masthead">
        <div className="container about-profile-grid">
          <div data-reveal="">
            <span className="eyebrow">{ABOUT_CONTENT.eyebrow}</span>
            <h1 className="display-serif page-display-title">{ABOUT_CONTENT.headline}</h1>
            <p className="about-subtitle">{ABOUT_CONTENT.subtitle}</p>

            <div className="scholar-ledger" aria-label="Scholar profile facts">
              {ABOUT_CONTENT.ledger.map((row) => (
                <div key={row.label} className="ledger-cell">
                  <span className="ledger-label">{row.label}</span>
                  <span className="ledger-value">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="prose">
              {ABOUT_CONTENT.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="resume-folio">
              <div className="resume-folio-top">
                <div>
                  <h2 className="resume-folio-title">Curriculum Vitae &amp; Resume</h2>
                  <p className="resume-folio-note">
                    {resumeExists
                      ? 'Academic coursework and software engineering experience.'
                      : 'Updated PDF edition coming soon. Happy to share directly upon request.'}
                  </p>
                </div>

                {resumeExists ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <a
                      href={SITE_META.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <FileText size={16} aria-hidden="true" />
                      <span>View Resume</span>
                    </a>
                    <a
                      href={SITE_META.resumePath}
                      download="Ryan_Juergens_Resume.pdf"
                      className="btn btn-outline"
                    >
                      <Download size={16} aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn btn-navy"
                    onClick={() => setShowResumeFallback((prev) => !prev)}
                    aria-expanded={showResumeFallback}
                  >
                    <FileText size={16} aria-hidden="true" />
                    <span>View / Download Resume</span>
                  </button>
                )}
              </div>

              {showResumeFallback && !resumeExists && (
                <div className="resume-fallback-alert" role="status">
                  Ryan&apos;s updated resume PDF is currently being finalized. For an immediate copy,
                  reach out directly at{' '}
                  <a
                    href={`mailto:${SITE_META.contactEmail}`}
                    style={{
                      color: 'var(--accent-orange)',
                      fontWeight: 600,
                      textDecoration: 'underline',
                    }}
                  >
                    {SITE_META.contactEmail}
                  </a>
                  .
                </div>
              )}
            </div>
          </div>

          <figure className="plate-figure" data-reveal="delay-1">
            <div className="plate-mat">
              <div className="plate-image-wrap" style={{ aspectRatio: '4 / 5' }}>
                <img
                  src={ABOUT_CONTENT.portrait.src}
                  alt={ABOUT_CONTENT.portrait.alt}
                  loading="eager"
                />
              </div>
              <figcaption className="plate-meta">
                <span className="mono-label" style={{ color: 'var(--accent-orange)' }}>
                  {ABOUT_CONTENT.portrait.plate}
                </span>
                <span className="plate-caption">{ABOUT_CONTENT.portrait.caption}</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="turning-point-band" aria-labelledby="first-global-heading">
        <div className="container turning-point-grid">
          <div className="spread-photo-wrap" data-reveal="">
            <img
              src={ABOUT_CONTENT.firstGlobalExperience.image}
              alt={ABOUT_CONTENT.firstGlobalExperience.alt}
              loading="lazy"
            />
            <div className="spread-photo-bar">
              <span>{ABOUT_CONTENT.firstGlobalExperience.location}</span>
            </div>
          </div>

          <div data-reveal="delay-1">
            <span className="eyebrow eyebrow-light">
              {ABOUT_CONTENT.firstGlobalExperience.eyebrow}
            </span>
            <h2
              id="first-global-heading"
              className="display-serif"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', color: '#ffffff', marginTop: 12 }}
            >
              {ABOUT_CONTENT.firstGlobalExperience.title}
            </h2>

            <blockquote className="turning-point-quote">
              “{ABOUT_CONTENT.firstGlobalExperience.pullQuote}”
            </blockquote>

            <div className="turning-point-prose">
              {ABOUT_CONTENT.firstGlobalExperience.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="gallery-section" aria-labelledby="camera-lens-heading">
        <div className="container">
          <div className="gallery-header-grid" data-reveal="">
            <div>
              <span className="eyebrow">{ABOUT_CONTENT.gallery.eyebrow}</span>
              <h2
                id="camera-lens-heading"
                className="display-serif serif-accent"
                style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.4rem)', marginTop: 12 }}
              >
                {ABOUT_CONTENT.gallery.title}
              </h2>
            </div>
            <p className="prose" style={{ margin: 0 }}>
              {ABOUT_CONTENT.gallery.intro}
            </p>
          </div>

          <div className="gallery-filter-bar" role="tablist" aria-label="Filter gallery by category">
            {FILTER_OPTIONS.map((opt) => {
              const count =
                opt.key === 'all'
                  ? ABOUT_CONTENT.gallery.items.length
                  : ABOUT_CONTENT.gallery.items.filter((i) => i.category === opt.key).length;
              const isActive = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`gallery-filter-btn ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setActiveFilter(opt.key);
                    setLightboxIndex(null);
                  }}
                >
                  <span>{opt.label}</span>
                  <span className="gallery-filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="gallery-mosaic">
            {filteredItems.map((item, index) => {
              const spanClass = `gallery-tile-${tileSpans[index] || 'half'}`;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`gallery-tile ${spanClass}`}
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open full-screen view: ${item.figure}, ${item.location}`}
                >
                  <div className="gallery-tile-frame">
                    <img
                      src={item.type === 'video' ? item.poster || item.src : item.src}
                      alt={item.alt}
                      loading="lazy"
                    />
                    <div className="gallery-tile-overlay">
                      <span className="gallery-expand-pill">
                        {item.type === 'video' ? (
                          <>
                            <Play size={12} aria-hidden="true" />
                            <span>Play Clip</span>
                          </>
                        ) : (
                          <>
                            <Expand size={12} aria-hidden="true" />
                            <span>Inspect Full-Screen</span>
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="gallery-tile-meta">
                    <div className="gallery-meta-top">
                      <span className="gallery-fig">{item.figure}</span>
                      <span className="gallery-loc">
                        <MapPin
                          size={11}
                          style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }}
                          aria-hidden="true"
                        />
                        {item.location} · {item.date}
                      </span>
                    </div>
                    <p className="gallery-caption">{item.caption}</p>
                    {item.artistCredit && (
                      <span className="gallery-artist-credit">
                        <Palette size={12} aria-hidden="true" />
                        <span>{item.artistCredit}</span>
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <LightboxModal
          items={filteredItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
        />
      )}
    </>
  );
}
