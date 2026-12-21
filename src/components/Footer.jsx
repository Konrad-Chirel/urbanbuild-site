import React from 'react';
import { Link } from 'react-router-dom';
import { openPrivacyPreferences } from './PrivacyPreferences';

const Footer = () => {
  return (
    <footer className="bg-primary text-white mt-16 pt-16 pb-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
                <path d="M50 5L90 28V72L50 95L10 72V28L50 5Z" stroke="currentColor" strokeWidth="8" strokeLinejoin="bevel"/>
                <path d="M50 5V40M10 28L50 40M90 28L50 40M50 40V95M10 72L50 40M90 72L50 40" stroke="currentColor" strokeWidth="4" strokeLinejoin="bevel" opacity="0.5"/>
              </svg>
              <span className="font-primary font-bold uppercase tracking-tight text-2xl">URBANBUILD</span>
            </div>
            <p className="text-white/70 max-w-sm">
              Excellence constructive et précision industrielle pour vos projets d'architecture moderne.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[18px]">share</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[18px]">link</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-6">
            <h4 className="font-primary font-bold text-xl uppercase tracking-wider text-accent">Navigation</h4>
            <nav className="flex flex-col gap-3.5 font-semibold uppercase text-base tracking-wide">
              <Link to="/" className="text-white/85 hover:text-accent transition-colors py-0.5">Accueil</Link>
              <Link to="/about" className="text-white/85 hover:text-accent transition-colors py-0.5">À Propos</Link>
              <Link to="/services" className="text-white/85 hover:text-accent transition-colors py-0.5">Services</Link>
              <Link to="/projects" className="text-white/85 hover:text-accent transition-colors py-0.5">Projets</Link>
              <Link to="/contact" className="text-white/85 hover:text-accent transition-colors py-0.5">Contact</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="font-primary font-bold text-xl uppercase tracking-wider text-accent">Contact</h4>
            <div className="space-y-4 text-base">
              <div className="flex items-start gap-4 text-white/85">
                <span className="material-symbols-outlined text-accent text-[22px] mt-0.5">location_on</span>
                <p>Quartier Haie Vive<br />Cotonou, Bénin</p>
              </div>
              <div className="flex items-center gap-4 text-white/85">
                <span className="material-symbols-outlined text-accent text-[22px]">call</span>
                <p>+229 01 97 00 00 00</p>
              </div>
              <div className="flex items-center gap-4 text-white/85">
                <span className="material-symbols-outlined text-accent text-[22px]">mail</span>
                <p>contact@urbanbuild.fr</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright & Legal */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/50 text-xs sm:text-sm font-semibold uppercase tracking-wider">
          <span>© {new Date().getFullYear()} UrbanBuild. Tous droits réservés.</span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/confidentialite" className="hover:text-accent transition-colors">
              Confidentialité
            </Link>
            <Link to="/cgu" className="hover:text-accent transition-colors">
              CGU
            </Link>
            <button
              type="button"
              onClick={openPrivacyPreferences}
              className="hover:text-accent transition-colors uppercase cursor-pointer"
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
