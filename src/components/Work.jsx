import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { projects } from '../data/content';

export default function Work() {
  const [featured, ...rest] = projects;

  return (
    <section className="section work section--page" id="work">
      <div className="wrap">
        <Reveal mount delay={0.04} className={`work-featured work-featured--${featured.accent}`}>
          <div className="work-featured__glow" aria-hidden="true" />
          <div className="work-featured__index">01</div>
          <div className="work-featured__body">
            <div className="work-featured__browser">
              <span /><span /><span />
              <em>{featured.domain}</em>
            </div>
            <span className="work-featured__type">{featured.year} · {featured.type}</span>
            <h3>
              <a href={featured.url} target="_blank" rel="noopener noreferrer">
                {featured.title}
              </a>
            </h3>
            <p>{featured.description}</p>
            <ul>
              {featured.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a className="work-featured__cta" href={featured.url} target="_blank" rel="noopener noreferrer">
              Launch project
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
            </a>
          </div>
          <div className="work-featured__visual" aria-hidden="true">
            <div className="work-featured__orb" />
            <span>AI · CV · Flask</span>
          </div>
        </Reveal>

        <div className="work__grid">
          {rest.map((p, i) => (
            <motion.article
              key={p.id}
              className={`work-card work-card--${p.accent}`}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
            >
              <div className="work-card__shine" aria-hidden="true" />
              <div className="work-card__top">
                <span className="work-card__index">{String(i + 2).padStart(2, '0')}</span>
                <div className="work-card__meta">
                  <time>{p.year}</time>
                  <span>{p.type}</span>
                </div>
              </div>
              <div className="work-card__browser">
                <span /><span /><span />
                <em>{p.domain}</em>
              </div>
              <h3 className="work-card__title">
                <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a>
              </h3>
              <p className="work-card__desc">{p.description}</p>
              <ul className="work-card__stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <a className="work-card__link" href={p.url} target="_blank" rel="noopener noreferrer">
                View live →
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
