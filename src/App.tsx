import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ToolsSection } from './components/ToolsSection';
import { ToolExplorer } from './components/ToolExplorer';
import { HowItWorksAndPricing } from './components/HowItWorksAndPricing';
import { AccessModal } from './components/AccessModal';
import { IgnitionLoader } from './components/IgnitionLoader';

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSource, setModalSource] = useState<string | undefined>(undefined);

  const openAccessModal = (source?: string) => {
    setModalSource(source);
    setModalOpen(true);
  };

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  const replayLoader = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowLoader(true);
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <IgnitionLoader visible={showLoader} onComplete={handleLoaderComplete} />
      <Navbar
        onOpenAccess={openAccessModal}
        onReplayLoader={replayLoader}
      />
      <main>
        <Hero onOpenAccess={openAccessModal} />
        <ToolsSection />
        <ToolExplorer onOpenAccess={openAccessModal} />
        <HowItWorksAndPricing
          onOpenAccess={openAccessModal}
          onReplayLoader={replayLoader}
        />
      </main>
      <AccessModal
        open={modalOpen}
        source={modalSource}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
