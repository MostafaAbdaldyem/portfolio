import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { stackGroups } from '../data/content';

const accents = ['ember', 'gold', 'nile', 'ember'];

export default function Stack() {
  return (
    <section className="section stack section--page" id="stack">
      <div className="wrap">
        <div className="stack__grid">
          {stackGroups.map((g, i) => (
            <Reveal key={g.title} mount delay={i * 0.07} className={`stack__group stack__group--${accents[i]}`}>
              <div className="stack__group-glow" aria-hidden="true" />
              <span className="stack__group-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((item, j) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.07 + j * 0.04, duration: 0.45 }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
