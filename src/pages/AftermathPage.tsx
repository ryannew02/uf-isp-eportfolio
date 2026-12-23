import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AFTERMATH_CONTENT, SITE_META } from '../data/portfolioContent';
import { BackToTop } from '../components/BackToTop';

export function AftermathPage() {
  return (
    <>
      <section className="atmospheric-hero atmospheric-hero-tall" aria-label="The Aftermath horizon header">
        <img
          src={AFTERMATH_CONTENT.heroImage}
          alt={AFTERMATH_CONTENT.heroAlt}
          className="atmospheric-hero-bg"
          style={{ objectPosition: 'center 56%' }}
        />
        <div className="atmospheric-hero-scrim" aria-hidden="true" />
        <div className="container atmospheric-hero-content" data-reveal="">
          <span className="eyebrow eyebrow-light">{AFTERMATH_CONTENT.eyebrow}</span>
          <h1 className="display-serif atmospheric-hero-title">{AFTERMATH_CONTENT.heroHeadline}</h1>
          <p className="atmospheric-hero-sub">{AFTERMATH_CONTENT.heroSubline}</p>
        </div>
      </section>

      <section className="essay-canvas" aria-labelledby="final-thoughts-heading">
        <div className="container-reading">
          <article>
            <header className="essay-header" data-reveal="">
              <span className="eyebrow">Reflective Synthesis</span>
              <h2 id="final-thoughts-heading" className="display-serif essay-title">
                {AFTERMATH_CONTENT.sectionTitle}
              </h2>
              <div className="essay-byline-row">
                <span>{AFTERMATH_CONTENT.byline}</span>
                <span className="essay-reading-pill">{AFTERMATH_CONTENT.readingTime}</span>
              </div>
            </header>

            {AFTERMATH_CONTENT.sections.map((section, sectionIdx) => (
              <div key={section.heading}>
                <section className="essay-section" data-reveal="">
                  <span className="essay-numeral" aria-hidden="true">
                    {section.numeral}
                  </span>
                  <h3 className="essay-section-heading">{section.heading}</h3>
                  <div className="essay-prose">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className={sectionIdx === 0 && pIdx === 0 ? 'essay-dropcap' : undefined}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>

                {sectionIdx === 1 && (
                  <blockquote className="essay-break-quote" data-reveal="">
                    “{AFTERMATH_CONTENT.pullQuoteBreak}”
                  </blockquote>
                )}
              </div>
            ))}

            <footer className="essay-signature" data-reveal="">
              <div>
                <div className="signature-name">— {SITE_META.scholarName}</div>
                <div className="mono-label" style={{ marginTop: 4 }}>
                  {SITE_META.university} · {SITE_META.programLabel}
                </div>
              </div>
              <span className="mono-label" style={{ color: 'var(--accent-orange)' }}>
                {AFTERMATH_CONTENT.signatureRoute}
              </span>
            </footer>
          </article>

          <nav className="aftermath-closing-nav" aria-label="Continue exploring portfolio">
            <Link to="/skills" className="btn btn-outline">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Skills Learned</span>
            </Link>
            <Link to="/experiences" className="btn btn-primary">
              <span>Explore Brazil &amp; OndaClara</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>

      <BackToTop />
    </>
  );
}
