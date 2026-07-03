import Reveal from './Reveal';
import { site, timeline } from '../data/content';

export default function About() {
  return (
    <section className="section about section--page" id="about">
      <div className="wrap about__layout">
        <Reveal mount className="about__photo-col">
          <div className="about__photo-frame">
            <img
              src="/assets/profile.png"
              alt={site.name}
              width={400}
              height={500}
              loading="eager"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement?.classList.add('about__photo-frame--empty');
              }}
            />
            <span className="about__badge">
              <span className="pulse" /> Cairo · Open to work
            </span>
          </div>
          <div className="about__stats">
            <div><strong>2+</strong><span>Years</span></div>
            <div><strong>3</strong><span>Live projects</span></div>
            <div><strong>MCIT</strong><span>Certified · Egypt</span></div>
          </div>
        </Reveal>

        <div className="about__content">
          <Reveal mount delay={0.06}>
            <p>
              CS grad from El-Shorouk Academy (Information Systems, 2025). Egyptian developer
              with two years of paid dev work — client sites, AI projects, and production debugging.
            </p>
            <p>
              Grad project: Arabic sign-language translator on{' '}
              <a href="https://rainbow-vacherin.netlify.app/" target="_blank" rel="noopener noreferrer">
                rainbow-vacherin.netlify.app
              </a>
              . Client work:{' '}
              <a href="https://medprojects.co/" target="_blank" rel="noopener noreferrer">
                medprojects.co
              </a>{' '}
              for a Saudi media company — built remotely from Cairo.
            </p>
            <blockquote className="about__quote">
              <strong>How I work:</strong> clear scope, regular updates, live URL before we call it done.
            </blockquote>
          </Reveal>

          <Reveal mount delay={0.12}>
            <h3 className="about__sub">Education</h3>
            <ul className="about__edu">
              <li>
                <strong>Bachelor — Information Systems</strong>
                <span>El-Shorouk Academy, Egypt · 2025</span>
              </li>
              <li>
                <strong>Web Development — MCIT</strong>
                <span>Ministry of Communications & IT, Egypt</span>
              </li>
            </ul>
          </Reveal>

          <Reveal mount delay={0.16}>
            <h3 className="about__sub">Timeline</h3>
            <ol className="about__timeline">
              {timeline.map((t) => (
                <li key={t.year + t.title}>
                  <span>{t.year}</span>
                  <div>
                    <strong>{t.title}</strong>
                    <p>{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
