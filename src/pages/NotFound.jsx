import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <main className="min-h-screen w-full bg-primary text-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-2xl flex flex-col items-center text-center gap-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <span
            aria-hidden="true"
            className="font-primary text-[92px] sm:text-[136px] font-bold tracking-tight leading-none select-none"
          >
            4<span className="text-accent">0</span>4
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/20 bg-white/10 text-white/90 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
            <span>Page introuvable</span>
          </span>
        </div>

        <h1 className="font-primary font-bold uppercase text-2xl sm:text-4xl tracking-tight text-white">
          Cette page n&apos;existe pas sur UrbanBuild.
        </h1>

        <p className="text-white/75 text-sm sm:text-base max-w-lg leading-relaxed">
          L&apos;adresse demandée est introuvable ou a été déplacée. Revenez à l&apos;accueil pour
          découvrir nos services et réalisations.
        </p>

        <div className="w-full max-w-md inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/15 bg-white/5 font-mono text-xs text-white/80 overflow-hidden">
          <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
          <span className="truncate">{location.pathname}</span>
          <span className="ml-auto px-2 py-0.5 bg-white/10 text-[10px] font-semibold shrink-0">
            HTTP 404
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2 w-full sm:w-auto">
          <Link
            to="/"
            className="px-7 py-3 bg-accent text-primary font-bold uppercase tracking-wider text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            <span>Retour à l&apos;accueil</span>
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 border border-white/25 text-white font-bold uppercase tracking-wider text-sm inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Page précédente</span>
          </button>
        </div>
      </div>
    </main>
  );
}
