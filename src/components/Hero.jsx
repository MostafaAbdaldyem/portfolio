import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from '../router/Router';
import Reveal from './Reveal';
import Logo from './Logo';
import CodePanel from './CodePanel';
import { site } from '../data/content';

export default function Hero() {
  const { navigate } = useRouter();
  const spotlight = useRef(null);

  useEffect(() => {
    const el = spotlight.current;
    if (!el) return;
    const move = (e) => {
      el.style.setProperty('--mx', `${e.clientX}px`);
      el.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero__spotlight" ref={spotlight} aria-hidden="true" />
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__mark" aria-hidden="true">MA</div>
      <div className="hero__line" aria-hidden="true" />

      <div className="wrap hero__layout">
        <div className="hero__copy">
          <Reveal>
            <p className="hero__status">
              <span className="pulse" /> {site.status} · {site.location}
              <span className="hero__flag" aria-label="Egypt"> · EG</span>
            </p>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="hero__hey">Hey — I&apos;m</p>
            <h1 className="hero__title">
              <span className="hero__title-shine">Mostafa Ahmed</span>
              <span className="hero__surname">Abdaldayem</span>
            </h1>
          </motion.div>

          <Reveal delay={0.12}>
            <p className="hero__role">{site.role}</p>
            <p className="hero__lead">
              Egyptian full-stack developer from Cairo — I build things that go live.
              Sign-language AI for my graduation project, a media platform for a KSA client,
              and the craft most portfolios skip: deploys, RTL, and production polish.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="hero__actions">
            <button type="button" className="btn btn--primary btn--glow" onClick={() => navigate('/work')}>
              <span>See my work</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => navigate('/contact')}>
              Get in touch
            </button>
            <a className="btn btn--ghost" href={site.resume} download>CV</a>
          </Reveal>

          <Reveal delay={0.24} className="hero__metrics">
            {[
              { v: '2+', l: 'Years' },
              { v: '3', l: 'Live sites' },
              { v: 'EG', l: 'Cairo based' },
            ].map((m) => (
              <div key={m.l} className="metric-card">
                <strong>{m.v}</strong>
                <span>{m.l}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="hero__visual">
          <motion.div
            className="hero__logo-stage"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="hero__logo-ring">
              <div className="hero__logo-orbit" aria-hidden="true" />
              <Logo className="hero__logo" />
            </div>
          </motion.div>
          <CodePanel />
        </div>
      </div>
    </section>
  );
}
