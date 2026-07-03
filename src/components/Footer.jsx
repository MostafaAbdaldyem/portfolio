import { useRouter } from '../router/Router';
import { site } from '../data/content';

export default function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div>
          <p className="footer__name">{site.shortName}</p>
          <p className="footer__copy">© {new Date().getFullYear()} · {site.nationality} · {site.location}</p>
          <p className="footer__note">React · cinematic pages · hand-crafted</p>
        </div>
        <button type="button" className="footer__top" onClick={() => navigate('/')}>
          Home ↑
        </button>
      </div>
    </footer>
  );
}
