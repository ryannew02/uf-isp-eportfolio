import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { HOME_CONTENT } from '../data/portfolioContent';
import { SocialLinks } from '../components/SocialLinks';

export function HomePage() {
  const { featuredBrazilSpread } = HOME_CONTENT;

  return (
    <>
      <div className="masthead-strip">
        <div className="container masthead-strip-inner">
          <span className="mono-label">{HOME_CONTENT.mastheadLeft}</span>
          <span className="mono-label">{HOME_CONTENT.mastheadCenter}</span>
          <span className="mono-label">{HOME_CONTENT.mastheadRight}</span>
        </div>
      </div>

      <section className="home-cover">
        <div className="container home-cover-grid">
          <div data-reveal="">
            <h1 className="display-serif home-greeting-stack">
              <span className="home-greeting-big">{HOME_CONTENT.greeting}</span>
              <span className="home-greeting-sub">{HOME_CONTENT.greetingItalic}</span>
            </h1>

            <p className="home-lead">{HOME_CONTENT.lead}</p>

            <div className="home-bio">
              {HOME_CONTENT.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="home-actions">
              <Link to="/experiences" className="btn btn-primary">
                <span>Read the Brazil Story</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn btn-outline">
                <span>About Me</span>
              </Link>
            </div>

            <div className="home-social-block">
              <SocialLinks variant="pills" tone="light" />
            </div>
          </div>

          <figure className="plate-figure" data-reveal="delay-1">
            <div className="plate-mat">
              <div className="plate-image-wrap" style={{ aspectRatio: '4 / 3' }}>
                <img
                  src={HOME_CONTENT.heroPhoto.src}
                  alt={HOME_CONTENT.heroPhoto.alt}
                  loading="eager"
                />
              </div>
              <figcaption className="plate-meta">
                <div>
                  <span className="mono-label" style={{ color: 'var(--accent-orange)', marginRight: 10 }}>
                    {HOME_CONTENT.heroPhoto.plate}
                  </span>
                  <span className="plate-caption">{HOME_CONTENT.heroPhoto.caption}</span>
                </div>
                <span className="mono-label">{HOME_CONTENT.heroPhoto.location}</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="feature-spread-dark" aria-labelledby="brazil-spread-heading">
        <div className="container feature-spread-grid">
          <div data-reveal="">
            <span className="eyebrow eyebrow-light">{featuredBrazilSpread.eyebrow}</span>
            <h2 id="brazil-spread-heading" className="display-serif feature-spread-title">
              {featuredBrazilSpread.title}
            </h2>
            <p className="feature-spread-tagline">{featuredBrazilSpread.tagline}</p>
            <p className="feature-spread-summary">{featuredBrazilSpread.summary}</p>

            <div className="spread-pillars">
              {featuredBrazilSpread.pillars.map((pillar) => (
                <div key={pillar.label} className="spread-pillar-row">
                  <span className="spread-pillar-label">{pillar.label}</span>
                  <span className="spread-pillar-detail">{pillar.detail}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/experiences" className="btn btn-primary">
                <span>Explore Full Case Study</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={featuredBrazilSpread.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light"
              >
                <span>Open OndaClara</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="spread-photo-wrap" data-reveal="delay-1">
            <img
              src={featuredBrazilSpread.image}
              alt={featuredBrazilSpread.imageAlt}
              loading="lazy"
            />
            <div className="spread-photo-bar">
              <span>{featuredBrazilSpread.photoLocation}</span>
              <span>Dec 2026</span>
            </div>
          </div>
        </div>
      </section>

      <section className="favorite-quote-band" aria-labelledby="favorite-quote-heading">
        <div className="container-reading favorite-quote-inner" data-reveal="">
          <span id="favorite-quote-heading" className="eyebrow">
            {HOME_CONTENT.favoriteQuote.eyebrow}
          </span>
          <blockquote className="favorite-quote-text" lang="pt-BR">
            “{HOME_CONTENT.favoriteQuote.quotePt}”
          </blockquote>
          <div className="quote-translation-box">
            <span className="mono-label" style={{ color: 'var(--accent-orange)' }}>
              English Translation
            </span>
            <p className="quote-translation-text">“{HOME_CONTENT.favoriteQuote.quoteEn}”</p>
          </div>
          <div className="favorite-quote-attr">
            <span className="favorite-quote-author">{HOME_CONTENT.favoriteQuote.attribution}</span>
            <span className="mono-label">{HOME_CONTENT.favoriteQuote.role}</span>
          </div>
          <p className="favorite-quote-context">{HOME_CONTENT.favoriteQuote.context}</p>
        </div>
      </section>

      <section className="home-index-section" aria-labelledby="chapters-heading">
        <div className="container">
          <div className="section-heading-bar" data-reveal="">
            <div>
              <span className="eyebrow">ePortfolio Index</span>
              <h2
                id="chapters-heading"
                className="section-heading"
                style={{ fontSize: 'clamp(1.95rem, 3.5vw, 2.75rem)', marginTop: 10 }}
              >
                Chapters of my global journey
              </h2>
            </div>
            <span className="mono-label">04 Sections · UF ISP</span>
          </div>

          <div className="chapter-index-list">
            {HOME_CONTENT.highlights.map((card, idx) => (
              <Link
                key={card.id}
                to={card.to}
                className="chapter-row"
                data-reveal={idx > 0 ? `delay-${Math.min(idx, 3)}` : ''}
              >
                <span className="chapter-num" aria-hidden="true">
                  {card.chapter}
                </span>

                <div>
                  <span className="mono-label" style={{ color: 'var(--accent-orange)' }}>
                    {card.eyebrow}
                  </span>
                  <h3 className="chapter-title">{card.title}</h3>
                  <p className="chapter-summary">{card.summary}</p>
                </div>

                <div className="chapter-thumb" aria-hidden="true">
                  <img src={card.image} alt={card.imageAlt} loading="lazy" />
                </div>

                <span className="chapter-arrow" aria-hidden="true">
                  <ArrowRight size={17} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
