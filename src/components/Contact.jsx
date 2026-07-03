import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { site } from '../data/content';

export default function Contact() {
  return (
    <section className="section contact section--page" id="contact">
      <div className="wrap">
        <Reveal mount className="contact__stage">
          <div className="contact__glow" aria-hidden="true" />
          <div className="contact__rings" aria-hidden="true">
            <span /><span /><span />
          </div>
          <div className="contact__inner">
            <motion.a
              className="contact__email"
              href={`mailto:${site.email}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {site.email}
            </motion.a>
            <div className="contact__row">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              <a href={site.resume} download>Resume PDF</a>
            </div>
            <p className="contact__langs">Arabic — Native · English — Fluent</p>
            <p className="contact__location">{site.nationality} · {site.location}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
