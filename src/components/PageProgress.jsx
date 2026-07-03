import { useRouter } from '../router/Router';
import { navLinks } from '../data/content';

export default function PageProgress() {
  const { path } = useRouter();
  const idx = navLinks.findIndex((l) => l.path === path);
  const pct = ((idx + 1) / navLinks.length) * 100;

  return (
    <div className="page-progress" aria-hidden="true">
      <span className="page-progress__fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
