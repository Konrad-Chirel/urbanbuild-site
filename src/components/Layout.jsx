import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollToTopButton from './ScrollToTopButton';
import PrivacyPreferences from './PrivacyPreferences';

const Layout = () => {
  return (
    <>
      <Header />
      <main className="flex flex-col relative w-full pt-[88px] bg-surface min-h-screen">
        <div className="flex flex-col w-full overflow-x-hidden">
          <Outlet />
        </div>
        <Footer />
        <ScrollToTopButton />
        <PrivacyPreferences />
      </main>
    </>
  );
};

export default Layout;
