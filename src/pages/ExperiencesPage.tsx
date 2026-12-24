import { BookOpen, Calendar, Compass, Cpu, Globe2, MapPin } from 'lucide-react';
import { EXPERIENCES_CONTENT, type CourseItem } from '../data/portfolioContent';
import { OndaClaraSpotlight } from '../components/OndaClaraSpotlight';

function getCourseIcon(icon: CourseItem['icon']) {
  switch (icon) {
    case 'cpu':
      return <Cpu size={18} aria-hidden="true" />;
    case 'globe':
      return <Globe2 size={18} aria-hidden="true" />;
    case 'compass':
      return <Compass size={18} aria-hidden="true" />;
    case 'book':
    default:
      return <BookOpen size={18} aria-hidden="true" />;
  }
}

export function ExperiencesPage() {
  const visibleExperiences = EXPERIENCES_CONTENT.experiences.filter((exp) => exp.visible);

  return (
    <>
      <section className="experiences-header">
        <div className="container" data-reveal="">
          <span className="eyebrow">{EXPERIENCES_CONTENT.eyebrow}</span>
          <h1 className="display-serif page-display-title">{EXPERIENCES_CONTENT.headline}</h1>
          <p className="prose" style={{ margin: '12px 0 0' }}>
            {EXPERIENCES_CONTENT.intro}
          </p>
        </div>
      </section>

      {visibleExperiences.map((exp) => (
        <article key={exp.id}>
          <header className="experience-hero-banner">
            <img src={exp.heroImage} alt={exp.heroAlt} className="experience-hero-img" />
            <div className="experience-hero-scrim" aria-hidden="true" />
            <div className="container experience-hero-inner" data-reveal="">
              <span className="eyebrow eyebrow-light">{exp.eyebrow}</span>
              <h2 className="display-serif experience-hero-title">{exp.programTitle}</h2>
              <div className="experience-hero-meta">
                <span className="experience-hero-meta-item">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{exp.location}</span>
                </span>
                <span className="experience-hero-meta-item">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{exp.dates}</span>
                </span>
                <span className="experience-hero-meta-item">{exp.coordinates}</span>
              </div>
            </div>
          </header>

          <section className="experience-story-section">
            <div className="container experience-story-grid">
              <div data-reveal="">
                <div className="prose">
                  {exp.narrative.slice(0, 2).map((paragraph, idx) => (
                    <p key={idx} className={idx === 0 ? 'essay-dropcap' : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                {exp.secondaryImage && (
                  <figure className="experience-interlude" data-reveal="delay-1">
                    <img
                      src={exp.secondaryImage}
                      alt={exp.secondaryAlt || exp.programTitle}
                      loading="lazy"
                    />
                    {exp.secondaryCaption && <figcaption>{exp.secondaryCaption}</figcaption>}
                  </figure>
                )}

                {exp.narrative.length > 2 && (
                  <div className="prose">
                    {exp.narrative.slice(2).map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {exp.teamImage && (
                  <figure className="experience-interlude" data-reveal="delay-1">
                    <img
                      src={exp.teamImage}
                      alt={exp.teamAlt || exp.programTitle}
                      loading="lazy"
                    />
                    {exp.teamCaption && <figcaption>{exp.teamCaption}</figcaption>}
                  </figure>
                )}

                {exp.specialMoment && (
                  <div className="fieldwork-moment-box" data-reveal="">
                    <span className="eyebrow">{exp.specialMoment.eyebrow}</span>
                    <h3 className="fieldwork-moment-title">{exp.specialMoment.title}</h3>
                    <p className="fieldwork-moment-intro">{exp.specialMoment.intro}</p>
                    <div className="fieldwork-quotes-stack">
                      {exp.specialMoment.quotes.map((q) => (
                        <figure key={q.topic} className="fieldwork-quote-item">
                          <span className="mono-label" style={{ color: 'var(--accent-orange)' }}>
                            {q.topic}
                          </span>
                          <blockquote className="fieldwork-quote-body" lang="pt-BR">
                            “{q.textPt}”
                          </blockquote>
                          <div className="fieldwork-quote-translation">
                            <span className="mono-label">English Translation: </span>
                            <span>“{q.textEn}”</span>
                          </div>
                          <figcaption className="mono-label">{q.speaker}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <aside
                className="dossier-sidebar"
                aria-label="Program partners and mentors"
                data-reveal="delay-1"
              >
                <span className="mono-label">Fieldwork Dossier</span>
                <h3 className="dossier-heading">Partners, Mentors &amp; Team</h3>
                {exp.partnersAndMentors.map((group) => (
                  <div key={group.label} className="dossier-group">
                    <div className="dossier-label">{group.label}</div>
                    <ul className="dossier-list">
                      {group.names.map((name) => (
                        <li key={name} className="dossier-chip">
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </aside>
            </div>
          </section>

          {exp.projectSpotlight && <OndaClaraSpotlight project={exp.projectSpotlight} />}

          {exp.courses.length > 0 && (
            <section className="coursework-section" aria-label="UF Coursework and Global Learning">
              <div className="container">
                <div className="section-heading-bar" data-reveal="">
                  <div>
                    <span className="eyebrow">Academic Foundation</span>
                    <h3
                      className="section-heading"
                      style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', marginTop: 10 }}
                    >
                      UF Coursework &amp; Global Learning
                    </h3>
                  </div>
                  <span className="mono-label">University of Florida</span>
                </div>

                <div className="coursework-grid">
                  {exp.courses.map((course, idx) => (
                    <div
                      key={`${course.code}-${course.title}`}
                      className="course-ledger-card"
                      data-reveal={idx > 0 ? 'delay-1' : ''}
                    >
                      <div className="course-icon-circle">{getCourseIcon(course.icon)}</div>
                      <div>
                        <div className="course-code-row">
                          <span className="course-code">{course.code}</span>
                          <span className="course-term">· {course.term}</span>
                        </div>
                        <h4 className="course-title">{course.title}</h4>
                        <p className="course-focus">{course.focus}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </article>
      ))}
    </>
  );
}
