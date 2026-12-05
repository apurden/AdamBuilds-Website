import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import SearchBar from './SearchBar';
import PageviewTracker from './PageviewTracker';

interface LayoutProps {
  children: React.ReactNode;
}

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-white bg-brand-dark selection:bg-brand-accent selection:text-white overflow-x-hidden">
      <ScrollToTop />
      <PageviewTracker />
      <Navbar />
      <SearchBar />

      <main className="flex-grow pt-24 md:pt-28">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
