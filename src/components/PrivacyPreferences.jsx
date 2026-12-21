import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'urbanbuild_privacy_prefs_v1';
const OPEN_EVENT = 'urbanbuild:open-privacy-prefs';

export function openPrivacyPreferences() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

export default function PrivacyPreferences() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== 'accepted' && saved !== 'refused') {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }

    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const choose = (choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <aside
      role="dialog"
      aria-label="Préférences de confidentialité"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-[440px] z-[80] bg-primary text-white border border-white/15 shadow-2xl p-5"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="w-9 h-9 bg-white/10 text-accent flex items-center justify-center shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">shield</span>
        </span>
        <div className="space-y-1.5">
          <h2 className="font-primary font-bold uppercase tracking-wider text-sm text-white">
            Gestion des cookies
          </h2>
          <p className="text-xs leading-relaxed text-white/75">
            UrbanBuild utilise des cookies techniques nécessaires au bon fonctionnement du site et,
            avec votre accord, des mesures anonymes de fréquentation.{' '}
            <Link to="/confidentialite" className="text-accent font-semibold hover:underline">
              En savoir plus
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => choose('refused')}
          className="px-4 py-2 border border-white/25 text-white/90 hover:bg-white/10 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="px-4 py-2 bg-accent text-primary hover:opacity-90 text-xs font-bold uppercase tracking-wider transition-opacity cursor-pointer"
        >
          Accepter
        </button>
      </div>
    </aside>
  );
}
