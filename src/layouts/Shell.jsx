import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useRouter } from '../router/Router';
import Nav from '../components/Nav';
import SideRail from '../components/SideRail';
import Footer from '../components/Footer';
import PageProgress from '../components/PageProgress';
import PageTransition from '../components/PageTransition';
import ParticleField from '../components/ParticleField';
import AmbientLayer from '../components/AmbientLayer';
import { navLinks, site } from '../data/content';

const PAGE_TITLES = {
  '/': `${site.shortName} — Full-stack & AI Developer`,
  '/work': `Work — ${site.shortName}`,
  '/about': `About — ${site.shortName}`,
  '/stack': `Stack — ${site.shortName}`,
  '/contact': `Contact — ${site.shortName}`,
};

const PAGE_CLASSES = {
  '/': 'page--home',
  '/work': 'page--work',
  '/about': 'page--about',
  '/stack': 'page--stack',
  '/contact': 'page--contact',
};

export default function Shell({ children }) {
  const { path, navigate } = useRouter();
  const isHome = path === '/';

  useEffect(() => {
    document.title = PAGE_TITLES[path] || site.name;
  }, [path]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input, textarea, [contenteditable="true"]')) return;
      const link = e.target.closest('a[href^="http"], a[download]');
      if (link && !e.target.closest('.nav__links')) return;

      const idx = navLinks.findIndex((l) => l.path === path);
      if (e.key === 'ArrowRight' && idx < navLinks.length - 1) {
        e.preventDefault();
        navigate(navLinks[idx + 1].path);
      }
      if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault();
        navigate(navLinks[idx - 1].path);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [path, navigate]);

  return (
    <>
      <div className="top-line" aria-hidden="true" />
      <PageProgress />
      <AmbientLayer />
      <ParticleField />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <SideRail />
      <main className="main-stage" data-page={path.replace('/', '') || 'home'}>
        <AnimatePresence mode="wait">
          <PageTransition key={path} className={PAGE_CLASSES[path] || ''}>
            {children}
          </PageTransition>
        </AnimatePresence>
      </main>
      {!isHome && <Footer />}
    </>
  );
}
