import { useState } from 'react';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { SOCIAL_LINKS, type SocialLinkItem } from '../data/portfolioContent';

interface SocialLinksProps {
  variant?: 'pills' | 'icons';
  tone?: 'light' | 'dark';
}

function getSocialIcon(id: SocialLinkItem['id']) {
  switch (id) {
    case 'linkedin':
      return <Linkedin size={17} aria-hidden="true" />;
    case 'github':
      return <Github size={17} aria-hidden="true" />;
    case 'instagram':
      return <Instagram size={17} aria-hidden="true" />;
    case 'email':
      return <Mail size={17} aria-hidden="true" />;
  }
}

export function SocialLinks({ variant = 'pills', tone = 'light' }: SocialLinksProps) {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className={`social-bar-wrap ${tone === 'dark' ? 'social-bar-dark' : ''}`}>
      <div className="social-bar" role="list" aria-label="Social and contact links">
        {SOCIAL_LINKS.map((item) => {
          const isIconOnly = variant === 'icons';
          const className = `social-pill ${isIconOnly ? 'social-icon-only' : ''}`;

          if (item.isPlaceholder || !item.href) {
            return (
              <button
                key={item.id}
                type="button"
                className={className}
                aria-label={item.label}
                title={item.placeholderNote || `${item.label} coming soon`}
                onClick={() =>
                  setNotice((current) =>
                    current === (item.placeholderNote || `${item.label} coming soon.`)
                      ? null
                      : item.placeholderNote || `${item.label} coming soon.`
                  )
                }
              >
                {getSocialIcon(item.id)}
                {!isIconOnly && <span>{item.label}</span>}
              </button>
            );
          }

          const isExternal = item.href.startsWith('http');
          return (
            <a
              key={item.id}
              href={item.href}
              className={className}
              aria-label={`${item.label}: ${item.displayText}`}
              title={item.displayText}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              {getSocialIcon(item.id)}
              {!isIconOnly && <span>{item.label}</span>}
            </a>
          );
        })}
      </div>

      {notice && (
        <span className="social-notice" role="status" aria-live="polite">
          {notice}
        </span>
      )}
    </div>
  );
}
