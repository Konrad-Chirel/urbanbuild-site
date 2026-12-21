import React from 'react';
import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div className="w-full py-16 md:py-24">
      <div className="container mx-auto max-w-4xl space-y-10">
        <div className="space-y-3 border-b border-gray-200 pb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-[2px] bg-accent" />
            <span className="text-accent font-primary font-bold uppercase tracking-[0.25em] text-xs">
              Conformité RGPD
            </span>
          </div>
          <h1 className="h2 text-primary">Politique de confidentialité</h1>
          <p className="text-secondary text-sm">Dernière mise à jour : décembre 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="font-primary font-bold text-xl uppercase text-primary">
            1. Collecte des données
          </h2>
          <p className="text-secondary leading-relaxed">
            Les informations recueillies via le formulaire de demande de devis (nom, prénom,
            adresse e-mail, téléphone et description du projet) sont utilisées exclusivement par
            UrbanBuild afin d&apos;étudier votre besoin et de vous répondre dans les meilleurs
            délais.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-primary font-bold text-xl uppercase text-primary">
            2. Conservation &amp; sécurité
          </h2>
          <p className="text-secondary leading-relaxed">
            Aucune donnée personnelle n&apos;est vendue ou cédée à des tiers. Les échanges avec le
            site sont protégés par chiffrement HTTPS et des en-têtes de sécurité renforcés.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-primary font-bold text-xl uppercase text-primary">
            3. Cookies &amp; préférences
          </h2>
          <p className="text-secondary leading-relaxed">
            Vous pouvez accepter ou refuser les cookies non essentiels à tout moment depuis le
            bandeau dédié ou via le lien « Cookies » situé dans le pied de page.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-primary font-bold text-xl uppercase text-primary">4. Vos droits</h2>
          <p className="text-secondary leading-relaxed">
            Vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos
            données en écrivant à{' '}
            <a href="mailto:contact@urbanbuild.fr" className="text-accent font-semibold underline">
              contact@urbanbuild.fr
            </a>
            .
          </p>
        </section>

        <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link to="/" className="font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors">
            ← Retour à l&apos;accueil
          </Link>
          <Link to="/cgu" className="font-bold uppercase tracking-wider text-accent hover:underline">
            Consulter les CGU →
          </Link>
        </div>
      </div>
    </div>
  );
}
