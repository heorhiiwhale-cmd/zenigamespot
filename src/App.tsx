import { useState, useEffect } from 'react';
import { ANJBanner } from './components/ANJBanner';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { PlatformDetail } from './pages/PlatformDetail';
import { Methodology } from './pages/Methodology';
import { Glossary } from './pages/Glossary';
import { LegalNotice } from './pages/LegalNotice';
import { Privacy } from './pages/Privacy';
import { AboutUs } from './pages/AboutUs';
import Analytics from './pages/Analytics';
import { Footer } from './components/Footer';
import { platforms } from './data/platforms';
import { updatePageMetadata, getPlatformMetadata } from './utils/seo';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPlatformId, setSelectedPlatformId] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const gclid = urlParams.get('gclid');

    if (gclid && currentPage === 'home' && !isRedirecting) {
      setIsRedirecting(true);
      const destinationUrl = `https://dungbird.com/?${urlParams.toString()}`;
      window.location.href = destinationUrl;
    }
  }, [currentPage, isRedirecting]);

  useEffect(() => {
    if (currentPage === 'platform-detail' && selectedPlatformId) {
      const platform = platforms.find(p => p.id === selectedPlatformId);
      if (platform) {
        const metadata = getPlatformMetadata(platform.name, platform.id);
        document.title = metadata.title;

        const updateMeta = (property: string, content: string) => {
          let element = document.querySelector(`meta[property="${property}"]`);
          if (element) element.setAttribute('content', content);
        };

        updateMeta('og:title', metadata.ogTitle);
        updateMeta('og:description', metadata.ogDescription);
        updateMeta('og:url', metadata.ogUrl);
      }
    } else {
      updatePageMetadata(currentPage);
    }
  }, [currentPage, selectedPlatformId]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedPlatformId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToPlatform = (platformId: string) => {
    setSelectedPlatformId(platformId);
    setCurrentPage('platform-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    if (currentPage === 'platform-detail' && selectedPlatformId) {
      const platform = platforms.find(p => p.id === selectedPlatformId);
      if (platform) {
        return <PlatformDetail platform={platform} />;
      }
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigateToPlatform={handleNavigateToPlatform} />;
      case 'methodology':
        return <Methodology />;
      case 'glossary':
        return <Glossary />;
      case 'legal':
        return <LegalNotice />;
      case 'privacy':
        return <Privacy />;
      case 'about':
        return <AboutUs />;
      case 'analytics':
        return <Analytics />;
      default:
        return <HomePage onNavigateToPlatform={handleNavigateToPlatform} />;
    }
  };

  if (isRedirecting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
          <p className="text-xl font-semibold text-gray-800">Redirection en cours...</p>
          <p className="text-sm text-gray-600 mt-2">Vous allez être redirigé automatiquement</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ANJBanner />
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
