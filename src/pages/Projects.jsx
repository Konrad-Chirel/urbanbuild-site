import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function Projects() {
  return (
    <main className="w-full pt-20">
      <div className="flex flex-col w-full">
        {/* Hero Banner */}
        <section className="relative w-full h-[60vh] min-h-[400px] flex items-center overflow-hidden bg-primary">
          <div className="absolute inset-0 z-0">
            <div
              className="w-full h-full bg-cover bg-center opacity-40 transition-transform duration-1000 hover:scale-105"
              style={{
                backgroundImage:
                  "url('/assets_2/assets/img/hero/bg.jpg')",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
          </div>
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="container relative z-10 mx-auto"
          >
            <motion.nav variants={fadeUp} className="flex items-center gap-2 mb-6 text-white/60 font-primary font-bold text-xs uppercase tracking-widest">
              <Link className="hover:text-accent transition-colors" to="/">Accueil</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-accent">Projets</span>
            </motion.nav>
            <motion.h1 variants={fadeUp} className="h1 text-white uppercase max-w-2xl leading-tight text-3xl sm:text-4xl md:text-[40px] xl:text-[54px]">
              Notre <span className="text-accent">Héritage</span> dans les Fondations
            </motion.h1>
            <motion.div variants={fadeUp} className="mt-8 w-24 h-1 bg-accent"></motion.div>
          </motion.div>
          {/* Vertical Decorative Text */}
          <div className="absolute right-8 bottom-12 hidden lg:block [writing-mode:vertical-rl] text-white/10 font-primary font-bold tracking-[0.5em] uppercase text-xs">
            Bâtir l'Excellence Depuis 1994
          </div>
        </section>
        
        {/* Filter Bar */}
        <section className="bg-white border-b border-gray-200 sticky top-20 z-40 shadow-sm">
          <div className="container mx-auto">
            <div className="flex flex-wrap items-center justify-between py-6 gap-6">
              <div className="flex flex-wrap items-center gap-2 lg:gap-8 font-primary font-bold text-xs tracking-widest uppercase">
                <button
                  className="px-4 py-2 transition-all bg-primary text-white border-b-2 border-accent"
                  data-filter="all"
                >
                  Tous
                </button>
                <button
                  className="px-4 py-2 transition-all text-secondary hover:text-primary hover:border-b-2 hover:border-accent"
                  data-filter="construction"
                >
                  Construction
                </button>
                <button
                  className="px-4 py-2 transition-all text-secondary hover:text-primary hover:border-b-2 hover:border-accent"
                  data-filter="renovation"
                >
                  Rénovation
                </button>
                <button
                  className="px-4 py-2 transition-all text-secondary hover:text-primary hover:border-b-2 hover:border-accent"
                  data-filter="industrial"
                >
                  Industriel
                </button>
                <button
                  className="px-4 py-2 transition-all text-secondary hover:text-primary hover:border-b-2 hover:border-accent"
                  data-filter="residential"
                >
                  Résidentiel
                </button>
              </div>
              <div className="flex items-center gap-3 text-secondary font-primary font-bold text-xs uppercase tracking-widest">
                <span className="material-symbols-outlined text-lg">grid_view</span>
                <span>Affichage de 06 Projets</span>
              </div>
            </div>
          </div>
        </section>

        {/* Project Grid */}
        <section className="bg-[#f9f9f9] py-16 md:py-24">
          <div className="container mx-auto">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                { 
                  img: "/assets_2/assets/img/work/construction.jpg",
                  cat: "Résidentiel", title: "Résidence Les Cèdres"
                },
                { 
                  img: "/assets_2/assets/img/work/renovation.jpg",
                  cat: "Rénovation", title: "Rénovation Haussmann"
                },
                { 
                  img: "/assets_2/assets/img/work/restoration.jpg",
                  cat: "Construction", title: "Centre Commercial Étoile"
                },
                { 
                  img: "/assets_2/assets/img/work/consulting.jpg",
                  cat: "Résidentiel", title: "Villa Bord de Mer"
                },
                { 
                  img: "/assets_2/assets/img/services/thumb-1.jpg",
                  cat: "Rénovation", title: "Loft Atelier Marais"
                },
                { 
                  img: "/assets_2/assets/img/services/thumb-2.jpg",
                  cat: "Construction", title: "Immeuble Résidentiel Nantes"
                }
              ].map((project, i) => (
                <motion.div key={i} variants={fadeUp} className="group relative aspect-[4/5] overflow-hidden bg-primary cursor-pointer project-card shadow-sm hover:shadow-custom transition-shadow">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/80 transition-all duration-500 z-10"></div>
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={project.img}
                    alt={project.title}
                  />
                  <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-accent font-primary font-bold uppercase tracking-[0.2em] text-[12px] mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      {project.cat}
                    </span>
                    <h3 className="text-white h3 mb-6 opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                      {project.title}
                    </h3>
                    <div className="w-12 h-12 bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all delay-300">
                      <span className="material-symbols-outlined text-primary">arrow_forward</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Load More Button */}
            <div className="mt-20 flex justify-center">
              <button className="btn-outline">
                Charger Plus de Projets
              </button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-primary py-16 md:py-24 border-y border-white/10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <path
                d="M50 0 L100 25 L100 75 L50 100 L0 75 L0 25 Z"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              ></path>
            </svg>
          </div>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 relative z-10"
          >
            {[
              { num: "250+", text: "Projets Réalisés" },
              { num: "15", text: "Prix de Design" },
              { num: "12", text: "Chantiers Actifs" },
              { num: "30y", text: "Expertise du Marché" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col gap-2">
                <span className="text-accent font-black text-5xl">{stat.num}</span>
                <span className="text-white/60 font-primary font-bold uppercase tracking-widest text-xs">
                  {stat.text}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Call to Action */}
        <section className="relative bg-white py-16 md:py-24 overflow-hidden px-4">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12"
          >
            <motion.div variants={fadeUp} className="max-w-xl">
              <h2 className="h2 text-primary mb-6 normal-case text-3xl md:text-[36px] xl:text-[46px]">
                Prêt à bâtir votre <span className="text-accent">vision ?</span>
              </h2>
              <p className="text-secondary text-lg">
                Toute grande structure commence par une conversation. Discutons de votre prochain projet phare et de la manière dont notre précision peut servir vos objectifs.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full lg:w-auto">
              <Link className="btn-primary text-center justify-center flex" to="/contact">Démarrer le Projet</Link>
              <Link className="btn-outline text-center justify-center flex" to="/about">Notre Processus</Link>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
