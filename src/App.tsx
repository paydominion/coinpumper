import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ToolsSection } from './components/ToolsSection';
import { UtilityCoinSection } from './components/UtilityCoinSection';
import { ToolExplorer } from './components/ToolExplorer';
import { HowItWorks } from './components/HowItWorks';
import { ConnectPage } from './components/ConnectPage';
import { IgnitionLoader } from './components/IgnitionLoader';

type Route = 'home' | 'connect';

function routeFromHash(): Route {
  return window.location.hash === '#/connect' ? 'connect' : 'home';
}

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash);
  const [showLoader, setShowLoader] = useState(() => routeFromHash() === 'home');

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/connect') {
        setRoute('connect');
        window.scrollTo({ top: 0 });
      } else {
        setRoute('home');
        const id = hash.slice(1);
        if (id) {
          requestAnimationFrame(() => {
            document.getElementById(id)?.scrollIntoView();
          });
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openConnect = useCallback(() => {
    window.location.hash = '#/connect';
  }, []);

  const goHome = useCallback(() => {
    window.location.hash = '#top';
  }, []);

  const replayLoader = useCallback(() => {
    window.location.hash = '#top';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowLoader(true);
  }, []);

  if (route === 'connect') {
    return (
      <div className="min-h-screen bg-canvas text-ink">
        <ConnectPage onBack={goHome} />
      </div>
    );
  }

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <IgnitionLoader visible={showLoader} onComplete={() => setShowLoader(false)} />
      <Navbar onOpenAccess={openConnect} onReplayLoader={replayLoader} />
      <main>
        <Hero onOpenAccess={openConnect} />
        <ToolsSection />
        <UtilityCoinSection />
        <ToolExplorer onOpenAccess={openConnect} />
        <HowItWorks onOpenAccess={openConnect} onReplayLoader={replayLoader} />
      </main>
    </div>
  );
}
