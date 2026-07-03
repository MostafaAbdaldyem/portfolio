import { useEffect, useState } from 'react';
import { Link, useRouter } from '../router/Router';
import { navLinks, site } from '../data/content';

export default function Nav() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__brand">
          {site.shortName}
        </Link>
        <nav className={`nav__links ${open ? 'nav__links--open' : ''}`} aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.id} to={link.path} className="nav__link">
              {link.label}
            </Link>
          ))}
          <a className="nav__cv" href={site.resume} download>
            CV
          </a>
        </nav>
        <button
          type="button"
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
