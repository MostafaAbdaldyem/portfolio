import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setTimeout(() => setDone(true), 150);
      return;
    }
    let p = 0;
    const t = setInterval(() => {
      p += 6 + Math.random() * 8;
      if (p >= 100) {
        p = 100;
        clearInterval(t);
        setTimeout(() => setDone(true), 400);
      }
      setProgress(p);
    }, 65);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (done) {
      const t = setTimeout(onComplete, 550);
      return () => clearTimeout(t);
    }
  }, [done, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader preloader--ultra"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className="preloader__orb" aria-hidden="true" />
          <div className="preloader-inner">
            <motion.div
              className="preloader__logo"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Logo />
            </motion.div>
            <span className="preloader-name">Mostafa</span>
            <div className="preloader-track">
              <motion.span className="preloader-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="preloader__pct">{Math.round(progress)}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
