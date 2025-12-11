import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import NumericSection from './components/NumericSection';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { About } from './components/About';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Team } from './components/Team';
import { Page } from './types';
import { Loading } from './components/Loading';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Network detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Simulate loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <>
            <Hero onNavigate={setCurrentPage} />
            <Services />
            <WhyChooseUs />
            <Gallery onNavigate={setCurrentPage} />
            <div id="about-section" className="scroll-mt-24">
              <About onNavigate={setCurrentPage} />
            </div>
            <Team />
            <Testimonials />
            <ContactForm />

          </>
        );
      case Page.SERVICES:
        return <Services />;
      case Page.ABOUT:
        return (
          <>
            <About showFullDetails={true} />
            <Team />
            <Gallery onNavigate={setCurrentPage} />
          </>
        );
      case Page.CONTACT:
        return <ContactForm />;
      case Page.GALLERY:
        return <Gallery showAll={true} onNavigate={setCurrentPage} />;

      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  if (isLoading || !isOnline) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;