import React from 'react';
import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="w-full py-16 md:py-24">
      <div className="container mx-auto max-w-4xl space-y-10">
        <div className="space-y-3 border-b border-gray-200 pb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-[2px] bg-accent" />
            <span className="text-accent font-primary font-bold uppercase tracking-[0.25em] text-xs">
              Mentions &amp; Cadre d&apos;utilisation
            </span>
          </div>
          <h1 className="h2 text-primary">Conditions Générales d&apos;Utilisation</h1>
          <p className="text-secondary text-sm">Dernière mise à jour : décembre 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="font-primary font-bold text-xl uppercase text-primary">1. Objet</h2>
          <p className="text-secondary leading-relaxed">
            Le présent site présente les prestations de construction, rénovation et aménagement
            d&apos;UrbanBuild ainsi que ses réalisations et un formulaire de demande de devis.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-primary font-bold text-xl uppercase text-primary">
            2. Propriété intellectuelle
          </h2>
          <p className="text-secondary leading-relaxed">
            Tous les textes, éléments graphiques, logos et visuels présentés sur ce site sont la
            propriété d&apos;UrbanBuild ou utilisés avec autorisation. Toute reproduction sans
            accord préalable est interdite.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-primary font-bold text-xl uppercase text-primary">
            3. Responsabilité &amp; devis
          </h2>
          <p className="text-secondary leading-relaxed">
            Les informations publiées sur le site sont fournies à titre indicatif. Seul un devis
            écrit et signé par les parties engage contractuellement UrbanBuild.
          </p>
        </section>

        <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link to="/" className="font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors">
            ← Retour à l&apos;accueil
          </Link>
          <Link
            to="/confidentialite"
            className="font-bold uppercase tracking-wider text-accent hover:underline"
          >
            Politique de confidentialité →
          </Link>
        </div>
      </div>
    </div>
  );
}
