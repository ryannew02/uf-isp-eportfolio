import { SKILLS_CONTENT } from '../data/portfolioContent';

export function SkillsPage() {
  return (
    <>
      <section className="atmospheric-hero" aria-label="Skills Learned banner">
        <img
          src={SKILLS_CONTENT.heroImage}
          alt={SKILLS_CONTENT.heroAlt}
          className="atmospheric-hero-bg"
        />
        <div className="atmospheric-hero-scrim" aria-hidden="true" />
        <div className="container atmospheric-hero-content" data-reveal="">
          <span className="eyebrow eyebrow-light">{SKILLS_CONTENT.eyebrow}</span>
          <h1 className="display-serif atmospheric-hero-title">{SKILLS_CONTENT.heroHeadline}</h1>
          <p className="atmospheric-hero-sub">{SKILLS_CONTENT.heroSubline}</p>
        </div>
      </section>

      <nav className="skills-jump-bar" aria-label="Jump to competency">
        <div className="container skills-jump-inner">
          {SKILLS_CONTENT.skills.map((skill) => (
            <a key={skill.id} href={`#skill-${skill.id}`} className="skills-jump-link">
              <span className="skills-jump-num">{skill.number}</span>
              <span>{skill.title}</span>
            </a>
          ))}
        </div>
      </nav>

      <section className="skills-body" aria-labelledby="skills-section-heading">
        <div className="container">
          <div className="skills-header-block" data-reveal="">
            <h2
              id="skills-section-heading"
              className="display-serif serif-accent"
              style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.4rem)' }}
            >
              {SKILLS_CONTENT.sectionTitle}
            </h2>
            <p className="skills-subtitle">{SKILLS_CONTENT.sectionSubtitle}</p>
          </div>

          <div>
            {SKILLS_CONTENT.skills.map((skill) => (
              <article
                key={skill.number}
                id={`skill-${skill.id}`}
                className="skill-spread"
                data-reveal=""
              >
                <div className="skill-spread-left">
                  <span className="skill-big-num" aria-hidden="true">
                    {skill.number}
                  </span>
                  <h3 className="skill-spread-title">
                    <span className="sr-only">{skill.number} </span>
                    {skill.title}
                  </h3>
                  <span className="skill-context-tag">{skill.contextTag}</span>
                </div>

                <div>
                  <p className="skill-reflection">{skill.reflection}</p>
                  <blockquote className="skill-pullquote">“{skill.pullQuote}”</blockquote>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
