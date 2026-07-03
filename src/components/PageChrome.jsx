import { Link } from '../router/Router';
import { navLinks } from '../data/content';

export default function PageChrome({ index, label, title, subtitle }) {
  const current = navLinks.find((l) => l.index === index);
  const next = navLinks[(navLinks.findIndex((l) => l.index === index) + 1) % navLinks.length];

  return (
    <header className="page-chrome">
      <div className="page-chrome__left">
        <span className="page-chrome__index">{index}</span>
        <span className="page-chrome__label">{label}</span>
      </div>
      <div className="page-chrome__center">
        <h1 className="page-chrome__title">{title}</h1>
        {subtitle && <p className="page-chrome__sub">{subtitle}</p>}
      </div>
      <Link to={next.path} className="page-chrome__next" activeClass="" title={`Next: ${next.label}`}>
        <span>Next</span>
        <strong>{next.label}</strong>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
      {current && <div className="page-chrome__bar" aria-hidden="true" />}
    </header>
  );
}
