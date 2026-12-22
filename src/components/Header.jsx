import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 flex flex-col">
        {/* Topbar equivalent */}
        <div className="bg-accent py-2 md:h-10 md:py-0 flex items-center justify-between px-2 md:px-8 text-[9px] sm:text-[11px] font-primary font-bold text-primary uppercase tracking-widest border-b border-primary/10">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
            <div className="flex items-center justify-center gap-4 w-full md:w-auto">
              <a className="flex items-center gap-1 sm:gap-2 hover:text-white transition-colors whitespace-nowrap" href="tel:+2290197000000">
                <div className="bg-primary text-accent p-1 flex items-center justify-center"><span className="material-symbols-outlined text-[12px] sm:text-[14px]">call</span></div>+229 01 97 00 00 00
              </a>
              <a className="flex items-center gap-1 sm:gap-2 hover:text-white transition-colors whitespace-nowrap" href="mailto:contact@urbanbuild.fr">
                <div className="bg-primary text-accent p-1 flex items-center justify-center"><span className="material-symbols-outlined text-[12px] sm:text-[14px]">mail</span></div>contact@urbanbuild.fr
              </a>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors font-bold text-sm">f</a>
              <a href="#" className="hover:text-white transition-colors font-bold text-sm">y</a>
              <a href="#" className="hover:text-white transition-colors font-bold text-sm">x</a>
              <a href="#" className="hover:text-white transition-colors font-bold text-sm">in</a>
            </div>
          </div>
        </div>
        {/* Main Header */}
        <div className="bg-primary h-20 md:h-24 flex items-center shadow-md relative z-50">
          <div className="container mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent group-hover:scale-105 transition-transform">
                <path d="M50 5L90 28V72L50 95L10 72V28L50 5Z" stroke="currentColor" strokeWidth="8" strokeLinejoin="bevel"/>
                <path d="M50 5V40M10 28L50 40M90 28L50 40M50 40V95M10 72L50 40M90 72L50 40" stroke="currentColor" strokeWidth="4" strokeLinejoin="bevel" opacity="0.5"/>
              </svg>
              <span className="font-primary font-bold uppercase tracking-tight text-2xl md:text-3xl text-white">URBANBUILD</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 h-full font-primary font-bold text-[12px] uppercase tracking-widest">
              <Link to="/" className={`transition-colors ${pathname === '/' ? 'text-accent' : 'text-white/70 hover:text-accent'}`}>Accueil</Link>
              <span className="text-accent">/</span>
              <Link to="/about" className={`transition-colors ${pathname === '/about' ? 'text-accent' : 'text-white/70 hover:text-accent'}`}>À Propos</Link>
              <span className="text-accent">/</span>
              <Link to="/services" className={`transition-colors ${pathname === '/services' ? 'text-accent' : 'text-white/70 hover:text-accent'}`}>Services</Link>
              <span className="text-accent">/</span>
              <Link to="/projects" className={`transition-colors ${pathname === '/projects' ? 'text-accent' : 'text-white/70 hover:text-accent'}`}>Projets</Link>
              <span className="text-accent">/</span>
              <Link to="/contact" className={`transition-colors ${pathname === '/contact' ? 'text-accent' : 'text-white/70 hover:text-accent'}`}>Contact</Link>
              
              <ThemeToggle className="ml-2" />

              <Link to="/contact" className="ml-2 flex items-center bg-white text-primary hover:bg-white/90 transition-colors">
                <span className="px-6 py-3 font-bold text-sm tracking-wider">DEVIS GRATUIT</span>
                <div className="bg-primary text-white w-10 h-10 flex items-center justify-center m-1">
                  <span className="material-symbols-outlined text-sm font-bold">north_east</span>
                </div>
              </Link>
            </nav>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <button onClick={toggleMobileMenu} className="w-10 h-10 flex items-center justify-center text-white focus:outline-none">
                <span className="material-symbols-outlined text-[32px]">{isMobileMenuOpen ? 'close' : 'menu'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-primary flex flex-col items-center justify-center pt-20 md:hidden">
          <nav className="flex flex-col items-center gap-8 relative z-10 w-full px-8 font-primary font-bold uppercase text-2xl">
            <Link to="/" onClick={toggleMobileMenu} className={`transition-colors w-full text-center pb-4 border-b border-white/10 ${pathname === '/' ? 'text-accent' : 'text-white hover:text-accent'}`}>Accueil</Link>
            <Link to="/about" onClick={toggleMobileMenu} className={`transition-colors w-full text-center pb-4 border-b border-white/10 ${pathname === '/about' ? 'text-accent' : 'text-white hover:text-accent'}`}>À Propos</Link>
            <Link to="/services" onClick={toggleMobileMenu} className={`transition-colors w-full text-center pb-4 border-b border-white/10 ${pathname === '/services' ? 'text-accent' : 'text-white hover:text-accent'}`}>Services</Link>
            <Link to="/projects" onClick={toggleMobileMenu} className={`transition-colors w-full text-center pb-4 border-b border-white/10 ${pathname === '/projects' ? 'text-accent' : 'text-white hover:text-accent'}`}>Projets</Link>
            <Link to="/contact" onClick={toggleMobileMenu} className={`transition-colors w-full text-center pb-4 border-b border-white/10 ${pathname === '/contact' ? 'text-accent' : 'text-white hover:text-accent'}`}>Contact</Link>
            <Link to="/contact" onClick={toggleMobileMenu} className="mt-4 w-full h-14 bg-accent text-primary flex items-center justify-center">Devis Gratuit</Link>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
