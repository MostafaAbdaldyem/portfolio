import { Link, useRouter } from '../router/Router';
import { navLinks } from '../data/content';

export default function SideRail() {
  const { path } = useRouter();

  return (
    <aside className="side-rail" aria-label="Pages">
      {navLinks.map((link) => (
        <Link
          key={link.id}
          to={link.path}
          className="side-rail__btn"
          title={link.label}
        >
          <span className="side-rail__index">{link.index}</span>
          <span className="side-rail__label">{link.label}</span>
        </Link>
      ))}
    </aside>
  );
}
