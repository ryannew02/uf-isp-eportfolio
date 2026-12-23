import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '../data/portfolioContent';
import { SocialLinks } from './SocialLinks';
import { useScrollReveal } from '../hooks/useReveal';

interface LayoutProps {
  children: ReactNode;
}

const PAGE_TITLES: Record<string, string> = {
  '/': 'Ryan Juergens | UF International Scholars Program ePortfolio',
  '/about': 'About Me — Ryan Juergens | UF ISP ePortfolio',
  '/experiences': 'Global Experiences & OndaClara — Ryan Juergens | UF ISP ePortfolio',
  '/skills': 'Skills Learned — Ryan Juergens | UF ISP ePortfolio',
  '/aftermath': 'The Aftermath: Now What? — Ryan Juergens | UF ISP ePortfolio',
};

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();

  useScrollReveal(pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setMenuOpen(false);
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES['/'];
  }, [pathname]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 20) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link
            to="/"
            className="brand-lockup"
            aria-label={`${SITE_META.scholarName} — ${SITE_META.programLabel}`}
          >
            <span className="brand-program">{SITE_META.programLabel}</span>
            <span className="brand-name">{SITE_META.scholarName}</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-link-num" aria-hidden="true">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="reading-progress-track" aria-hidden="true">
          <div
            className="reading-progress-bar"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <button
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="mobile-drawer-eyebrow">
            {SITE_META.university} · {SITE_META.programLabel}
          </div>

          <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-drawer-num" aria-hidden="true">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mobile-drawer-footer">
            <SocialLinks variant="icons" tone="dark" />
          </div>
        </div>
      )}

      <main id="main-content" className="site-main" key={pathname}>
        {children}
      </main>

      <footer className="site-footer" id="connect">
        <div className="container footer-inner">
          <span className="eyebrow eyebrow-light">Stay in Touch</span>
          <h2 className="footer-callout">Connect with me!</h2>
          <p className="footer-sub">
            Always glad to connect with ISP reviewers, fellow Gators exploring study abroad, faculty mentors, and engineering teams.
          </p>
          <SocialLinks variant="pills" tone="dark" />

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="footer-nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="footer-copyright">
            © {SITE_META.copyrightYear} {SITE_META.scholarName} · UF International Scholars Program ePortfolio
          </p>
        </div>
      </footer>
    </div>
  );
}
