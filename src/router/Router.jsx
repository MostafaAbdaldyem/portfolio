import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  Children,
  isValidElement,
} from 'react';

export const ROUTES = ['/', '/work', '/about', '/stack', '/contact'];

export function normalize(path) {
  const p = path.replace(/\/$/, '') || '/';
  return ROUTES.includes(p) ? p : '/';
}

const RouterCtx = createContext({ path: '/', navigate: () => {}, direction: 0 });

export function Router({ children }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname));
  const [direction, setDirection] = useState(0);
  const pathRef = useRef(path);

  useEffect(() => {
    pathRef.current = path;
  }, [path]);

  useEffect(() => {
    const raw = window.location.pathname.replace(/\/$/, '') || '/';
    if (!ROUTES.includes(raw)) {
      window.history.replaceState({}, '', '/');
      setPath('/');
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      const next = normalize(window.location.pathname);
      const from = pathRef.current;
      const fromIdx = ROUTES.indexOf(from);
      const toIdx = ROUTES.indexOf(next);
      setDirection(toIdx >= fromIdx ? 1 : -1);
      setPath(next);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to) => {
    const next = normalize(to);
    const from = pathRef.current;
    if (next === from) {
      window.scrollTo(0, 0);
      return;
    }
    const fromIdx = ROUTES.indexOf(from);
    const toIdx = ROUTES.indexOf(next);
    setDirection(toIdx >= fromIdx ? 1 : -1);
    window.history.pushState({}, '', next);
    setPath(next);
    window.scrollTo(0, 0);
  };

  return (
    <RouterCtx.Provider value={{ path, navigate, direction }}>
      {children}
    </RouterCtx.Provider>
  );
}

export function useRouter() {
  return useContext(RouterCtx);
}

export function Link({
  to,
  children,
  className = '',
  activeClass = 'is-active',
  onClick,
  ...props
}) {
  const { path, navigate } = useRouter();
  const isActive = path === normalize(to);

  return (
    <a
      href={to}
      className={`${className}${isActive ? ` ${activeClass}` : ''}`.trim()}
      aria-current={isActive ? 'page' : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        e.preventDefault();
        navigate(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

export function Route({ path: routePath, element }) {
  const { path } = useRouter();
  return normalize(path) === normalize(routePath) ? element : null;
}

export function Routes({ children }) {
  const { path } = useRouter();
  const current = normalize(path);

  for (const child of Children.toArray(children)) {
    if (!isValidElement(child) || !child.props?.path) continue;
    if (normalize(child.props.path) === current) {
      return child.props.element;
    }
  }

  return null;
}
