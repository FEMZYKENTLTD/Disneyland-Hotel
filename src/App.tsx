import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import Home from './pages/Home';

// Route-level code splitting keeps the first paint to the homepage only.
const Rooms = lazy(() => import('./pages/Rooms'));
const Dining = lazy(() => import('./pages/Dining'));
const Recreation = lazy(() => import('./pages/Recreation'));
const Plan = lazy(() => import('./pages/Plan'));
const GettingHere = lazy(() => import('./pages/GettingHere'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Faq = lazy(() => import('./pages/Faq'));
const Notes = lazy(() => import('./pages/Notes'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Restores scroll position on navigation; honours in-page anchors. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function RouteFallback() {
  return (
    <div className="grid min-h-[60svh] place-items-center bg-paper" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-brass-600" />
        <span className="text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ink-500">
          Loading
        </span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Header />
      <main id="main" className="min-h-[50svh]">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/recreation" element={<Recreation />} />
            <Route path="/plan" element={<Plan />} />
            <Route path="/getting-here" element={<GettingHere />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
