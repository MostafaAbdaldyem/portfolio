import { useCallback, useEffect, useState } from 'react';
import { Router, Routes, Route } from './router/Router';
import ErrorBoundary from './components/ErrorBoundary';
import Shell from './layouts/Shell';
import Preloader from './components/Preloader';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import StackPage from './pages/StackPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    document.body.classList.toggle('is-ready', ready);
  }, [ready]);

  return (
    <ErrorBoundary>
      <Preloader onComplete={onReady} />
      {ready && (
        <Router>
          <Shell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/stack" element={<StackPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </Shell>
        </Router>
      )}
    </ErrorBoundary>
  );
}
