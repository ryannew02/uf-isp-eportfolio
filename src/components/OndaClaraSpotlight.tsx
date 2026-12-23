import { useState } from 'react';
import {
  Accessibility,
  CheckCircle2,
  Droplets,
  ExternalLink,
  FileBarChart2,
  Github,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { ProjectCapability, ProjectSpotlight } from '../data/portfolioContent';

interface OndaClaraSpotlightProps {
  project: ProjectSpotlight;
}

function getCapabilityIcon(id: ProjectCapability['id']) {
  switch (id) {
    case 'community-reporting':
      return <Users size={16} aria-hidden="true" />;
    case 'accessibility':
      return <Accessibility size={16} aria-hidden="true" />;
    case 'whatsapp-bot':
      return <MessageCircle size={16} aria-hidden="true" />;
    case 'community-reports':
      return <FileBarChart2 size={16} aria-hidden="true" />;
  }
}

export function OndaClaraSpotlight({ project }: OndaClaraSpotlightProps) {
  const [activeId, setActiveId] = useState<ProjectCapability['id']>(
    project.capabilities[0]?.id ?? 'community-reporting'
  );
  const [selectedIssue, setSelectedIssue] = useState<string>('sem-agua');

  const activeCapability =
    project.capabilities.find((cap) => cap.id === activeId) ?? project.capabilities[0];

  return (
    <section className="ondaclara-band" aria-label={`${project.name} interactive project spotlight`}>
      <div className="container ondaclara-grid">
        <div>
          <span className="eyebrow eyebrow-light">{project.badge}</span>
          <h3 className="display-serif ondaclara-title">{project.name}</h3>
          <p className="ondaclara-tagline">{project.tagline}</p>
          <p className="ondaclara-summary">{project.summary}</p>

          <div className="ondaclara-actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Open Live App</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light"
            >
              <Github size={16} aria-hidden="true" />
              <span>View GitHub Repo</span>
            </a>
          </div>

          <div
            className="capability-selector"
            role="tablist"
            aria-label="OndaClara platform capabilities"
          >
            {project.capabilities.map((cap) => {
              const isSelected = cap.id === activeCapability?.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`capability-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => setActiveId(cap.id)}
                >
                  <span className="capability-num">{cap.index}</span>
                  <div>
                    <span className="capability-btn-title">
                      {getCapabilityIcon(cap.id)}
                      <span>{cap.label}</span>
                    </span>
                    {isSelected && <p className="capability-btn-desc">{cap.description}</p>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="device-stage" role="tabpanel" aria-label={activeCapability?.headline}>
          <div className="device-phone">
            <div className="device-status-bar">
              <span className="device-brand">
                <Droplets size={15} aria-hidden="true" />
                <span>OndaClara</span>
              </span>
              <span className="device-pill">PT · EN · Accessible</span>
            </div>

            <div className="device-body">
              {activeCapability?.id === 'community-reporting' && (
                <div>
                  <div className="device-kicker">Relato Comunitário · Recanto dos Humildes</div>
                  <h4 className="device-heading">O que aconteceu com a água hoje?</h4>
                  <div className="sim-option-grid">
                    {[
                      { id: 'sem-agua', pt: 'Sem água', en: 'Water outage' },
                      { id: 'pressao', pt: 'Baixa pressão', en: 'Low pressure' },
                      { id: 'qualidade', pt: 'Água turva', en: 'Cloudy water' },
                      { id: 'vazamento', pt: 'Vazamento', en: 'Street leak' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedIssue(opt.id)}
                        className={`sim-tile ${selectedIssue === opt.id ? 'sim-tile-active' : ''}`}
                        style={{ textAlign: 'left', cursor: 'pointer' }}
                      >
                        <span>{opt.pt}</span>
                        <span className="sim-tile-sub">{opt.en}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeCapability?.id === 'accessibility' && (
                <div>
                  <div className="device-kicker">Acessibilidade Universal · Design Inclusivo</div>
                  <h4 className="device-heading">Built for Every Neighbor</h4>
                  <div className="sim-option-grid">
                    <div className="sim-tile sim-tile-active">
                      <span>Português &amp; English</span>
                      <span className="sim-tile-sub">Plain-language multilingual prompts</span>
                    </div>
                    <div className="sim-tile">
                      <span>High-Contrast UI</span>
                      <span className="sim-tile-sub">Large tap targets &amp; clear hierarchy</span>
                    </div>
                    <div className="sim-tile">
                      <span>Mobile-First</span>
                      <span className="sim-tile-sub">Fast on everyday low-bandwidth devices</span>
                    </div>
                    <div className="sim-tile">
                      <span>Guided Flow</span>
                      <span className="sim-tile-sub">Simple step-by-step reporting</span>
                    </div>
                  </div>
                </div>
              )}

              {activeCapability?.id === 'whatsapp-bot' && (
                <div>
                  <div className="device-kicker">Canal Comunitário · WhatsApp</div>
                  <h4 className="device-heading">Everyday Chat Intake</h4>
                  <div className="sim-chat">
                    <div className="chat-bubble chat-user">
                      Olá, estamos sem água desde ontem à noite na rua principal.
                    </div>
                    <div className="chat-bubble chat-bot">
                      <strong>OndaClara:</strong> Obrigado! Seu relato foi registrado para{' '}
                      <em>Recanto dos Humildes</em>.
                    </div>
                    <div className="chat-bubble chat-bot">
                      <CheckCircle2
                        size={13}
                        style={{
                          display: 'inline',
                          verticalAlign: '-2px',
                          marginRight: 5,
                          color: '#c84b11',
                        }}
                        aria-hidden="true"
                      />
                      Incluído no relatório comunitário desta semana.
                    </div>
                  </div>
                </div>
              )}

              {activeCapability?.id === 'community-reports' && (
                <div>
                  <div className="device-kicker">Relatório Comunitário · Advocacy</div>
                  <h4 className="device-heading">Neighborhood Water Pulse</h4>
                  <div className="sim-bars">
                    {[
                      { label: 'Sem água (Outages)', pct: '64%' },
                      { label: 'Baixa pressão (Low pressure)', pct: '24%' },
                      { label: 'Qualidade / Cor (Water quality)', pct: '12%' },
                    ].map((bar) => (
                      <div key={bar.label} className="sim-bar-row">
                        <div className="sim-bar-head">
                          <span>{bar.label}</span>
                          <span>{bar.pct}</span>
                        </div>
                        <div className="sim-bar-track">
                          <div className="sim-bar-fill" style={{ width: bar.pct }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="device-impact-footer">
                <ShieldCheck
                  size={15}
                  style={{ flexShrink: 0, color: '#c84b11' }}
                  aria-hidden="true"
                />
                <span>{activeCapability?.impactNote}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
