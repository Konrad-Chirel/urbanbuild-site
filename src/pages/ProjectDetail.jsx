import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function ProjectDetail() {
  return (
    <main className="w-full pt-20">
      <div className="flex flex-col w-full">
        {/* Project Hero & Gallery Section */}
        <section className="w-full bg-white pb-16 md:pb-24">
          <div className="container mx-auto">
            <div className="flex flex-col lg:flex-row gap-4 md:gap-8">
              {/* Main Feature Image */}
              <motion.div 
                initial="hidden" animate="visible" variants={fadeUp}
                className="lg:w-[65%] relative group overflow-hidden bg-gray-200"
              >
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  className="w-full h-[400px] md:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
                  data-alt="A grand architectural shot of Résidence Les Cèdres in Lyon at sunset. The building features modern concrete forms blended with warm cedar wood paneling. The golden hour light catches the glass balconies, reflecting a soft orange glow. Professional architectural photography, sharp lines, industrial yet warm atmosphere, ultra-high resolution."
                  src="/assets_2/assets/img/work/construction.jpg"
                  alt=""
                />
                <div className="absolute bottom-8 left-8 z-20">
                  <span className="bg-accent text-primary font-primary font-bold px-4 py-2 uppercase tracking-widest text-xs">
                    Projet en Vedette
                  </span>
                </div>
              </motion.div>
              {/* Vertical Thumbnails */}
              <motion.div 
                initial="hidden" animate="visible" variants={staggerContainer}
                className="lg:w-[35%] flex flex-col gap-4"
              >
                <motion.div variants={fadeUp} className="relative h-[184px] overflow-hidden group cursor-pointer border border-gray-100 bg-gray-200">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    data-alt="Close-up detail of the cedar wood joinery and steel frame structure of the Résidence Les Cèdres. Sharp focus on materials, industrial craftsmanship, warm wood tones against cold grey steel. Bright daylight."
                    src="/assets_2/assets/img/services/thumb-1.jpg"
                    alt=""
                  />
                </motion.div>
                <motion.div variants={fadeUp} className="relative h-[184px] overflow-hidden group cursor-pointer border border-gray-100 bg-gray-200">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    data-alt="Interior view of a luxury apartment in Résidence Les Cèdres. High ceilings, exposed concrete walls polished to a satin finish, large floor-to-ceiling windows overlooking a lush courtyard. Minimalist high-end furniture."
                    src="/assets_2/assets/img/services/thumb-2.jpg"
                    alt=""
                  />
                </motion.div>
                <motion.div variants={fadeUp} className="relative h-[184px] overflow-hidden group cursor-pointer border border-gray-100 bg-primary flex items-center justify-center">
                  <img
                    className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity"
                    data-alt="External view of the landscaped gardens of Résidence Les Cèdres, showing the integration of nature with industrial architecture. Soft twilight lighting, glowing path lights."
                    src="/assets_2/assets/img/services/thumb-3.jpg"
                    alt=""
                  />
                  <span className="relative z-10 text-white font-primary font-bold uppercase tracking-widest">
                    +12 Photos
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Project Info Section */}
        <section className="w-full bg-white pb-16 md:pb-24">
          <div className="container mx-auto">
            <div className="flex flex-col lg:flex-row justify-between gap-16">
              {/* Main Content */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
                className="lg:w-[65%] flex flex-col"
              >
                <motion.div variants={fadeUp} className="flex items-center gap-4 mb-4">
                  <span className="text-accent font-primary font-bold uppercase tracking-widest text-xs">
                    Construction
                  </span>
                  <div className="h-[2px] w-12 bg-accent"></div>
                </motion.div>
                <motion.h1 variants={fadeUp} className="h1 text-primary mb-2">
                  Résidence Les Cèdres
                </motion.h1>
                <motion.p variants={fadeUp} className="font-secondary italic text-secondary mb-12 text-lg">
                  Lyon, France — 6ème Arrondissement
                </motion.p>
                <motion.div variants={fadeUp} className="grid grid-cols-1 gap-12">
                  <div className="flex flex-col gap-4">
                    <h3 className="h3 text-primary uppercase text-lg">
                      Le Contexte
                    </h3>
                    <p className="text-secondary text-lg leading-relaxed">
                      Située au cœur du quartier historique du textile de Lyon, la Résidence Les Cèdres a été conçue comme un pont entre l'héritage industriel de la ville et le luxe contemporain. Le site, autrefois un ensemble de petits ateliers, nécessitait une intervention à la fois sensible et audacieuse pour maximiser la densité sans sacrifier le rythme architectural unique du quartier.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className="h3 text-primary uppercase text-lg">
                      Le Défi
                    </h3>
                    <p className="text-secondary text-lg leading-relaxed">
                      Le principal défi résidait dans la stabilité du sol et la préservation de deux cèdres centenaires situés au centre de la parcelle. L'ingénierie des fondations a nécessité un système de porte-à-faux complexe pour éviter d'endommager les systèmes racinaires, tout en soutenant une structure en béton armé de sept étages.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className="h3 text-primary uppercase text-lg">
                      Notre Approche
                    </h3>
                    <p className="text-secondary text-lg leading-relaxed">
                      UrbanBuild a déployé une méthode de construction modulaire "Acier-Bois". Nous avons utilisé des nœuds structurels en acier préfabriqués, enveloppés de cèdre de récupération, garantissant à la fois un assemblage rapide et une finition tactile, centrée sur l'humain. Chaque joint a été fraisé avec une précision de 0,5 mm, reflétant notre engagement envers l'exactitude industrielle.
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Technical Sidebar */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                className="lg:w-[30%]"
              >
                <div className="sticky top-28 bg-[#f9f9f9] p-8 border-t-4 border-accent shadow-sm">
                  <h4 className="h4 text-primary mb-8 border-b border-gray-200 pb-4">
                    Détails Techniques
                  </h4>
                  <ul className="flex flex-col gap-6 mb-10">
                    <li className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-accent text-2xl">
                        category
                      </span>
                      <div>
                        <p className="font-primary font-bold uppercase text-gray-500 text-[10px] tracking-wider mb-1">
                          Catégorie
                        </p>
                        <p className="font-secondary font-semibold text-primary">
                          Résidentiel / Usage Mixte
                        </p>
                      </div>
                    </li>
                    <li className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-accent text-2xl">
                        square_foot
                      </span>
                      <div>
                        <p className="font-primary font-bold uppercase text-gray-500 text-[10px] tracking-wider mb-1">
                          Surface
                        </p>
                        <p className="font-secondary font-semibold text-primary">4 250 m²</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-accent text-2xl">
                        schedule
                      </span>
                      <div>
                        <p className="font-primary font-bold uppercase text-gray-500 text-[10px] tracking-wider mb-1">
                          Durée
                        </p>
                        <p className="font-secondary font-semibold text-primary">22 Mois</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-accent text-2xl">
                        location_on
                      </span>
                      <div>
                        <p className="font-primary font-bold uppercase text-gray-500 text-[10px] tracking-wider mb-1">
                          Lieu
                        </p>
                        <p className="font-secondary font-semibold text-primary">Lyon, France</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-accent text-2xl">
                        event
                      </span>
                      <div>
                        <p className="font-primary font-bold uppercase text-gray-500 text-[10px] tracking-wider mb-1">
                          Année
                        </p>
                        <p className="font-secondary font-semibold text-primary">2023</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-accent text-2xl">
                        payments
                      </span>
                      <div>
                        <p className="font-primary font-bold uppercase text-gray-500 text-[10px] tracking-wider mb-1">
                          Budget
                        </p>
                        <p className="font-secondary font-semibold text-primary">8.4M €</p>
                      </div>
                    </li>
                  </ul>
                  <Link to="/contact" className="w-full bg-accent hover:bg-primary text-primary hover:text-white transition-all duration-300 font-primary font-bold uppercase py-4 px-4 flex items-center justify-center gap-2 group tracking-wider text-sm shadow-sm">
                    <span>DISCUTER D'UN PROJET SIMILAIRE</span>
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                      arrow_right_alt
                    </span>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projets Similaires Section */}
        <section className="w-full bg-[#f9f9f9] py-16 md:py-24 border-t border-gray-200">
          <div className="container mx-auto">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="flex items-end justify-between mb-12"
            >
              <div className="flex flex-col gap-2">
                <span className="text-accent font-primary font-bold uppercase tracking-widest text-xs">
                  Portfolio
                </span>
                <h2 className="h2 text-primary">
                  Projets Similaires
                </h2>
              </div>
              <Link
                to="/projects"
                className="font-primary font-bold text-sm uppercase tracking-wider text-primary border-b-2 border-accent pb-1 hover:text-accent transition-colors"
              >
                Voir Tous Les Projets
              </Link>
            </motion.div>
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                { 
                  img: "/assets_2/assets/img/work/renovation.jpg",
                  cat: "Espace de Bureau", title: "Vitreum Plaza", loc: "Bordeaux, France"
                },
                { 
                  img: "/assets_2/assets/img/work/restoration.jpg",
                  cat: "Rénovation", title: "The Iron Foundry", loc: "Marseille, France"
                },
                { 
                  img: "/assets_2/assets/img/work/consulting.jpg",
                  cat: "Villa de Luxe", title: "Villa Monolithe", loc: "Annecy, France"
                }
              ].map((project, i) => (
                <motion.div key={i} variants={fadeUp} className="group cursor-pointer">
                  <div className="relative overflow-hidden mb-6 aspect-[4/5] bg-gray-200 rounded-sm shadow-sm hover:shadow-custom transition-shadow">
                    <img
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      src={project.img}
                      alt={project.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                      <span className="text-accent font-primary font-bold text-[10px] uppercase tracking-widest mb-2">
                        {project.cat}
                      </span>
                      <h4 className="h4 text-white">{project.title}</h4>
                    </div>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-primary font-bold uppercase tracking-wider text-primary">{project.title}</h4>
                      <p className="text-secondary text-xs">{project.loc}</p>
                    </div>
                    <span className="material-symbols-outlined text-primary group-hover:text-accent transition-colors">
                      arrow_outward
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full bg-primary py-16 md:py-24 relative overflow-hidden px-4">
          {/* Decorative Hex Grid Overlay */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  height="43.3"
                  id="hexagons"
                  patternTransform="scale(2)"
                  patternUnits="userSpaceOnUse"
                  width="50"
                >
                  <path
                    d="M25 0 L50 14.4 L50 43.3 L25 57.7 L0 43.3 L0 14.4 Z"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                  ></path>
                </pattern>
              </defs>
              <rect fill="url(#hexagons)" height="100%" width="100%"></rect>
            </svg>
          </div>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="container mx-auto relative z-10 text-center"
          >
            <h2 className="h2 text-white mb-10">
              Construisons votre vision <span className="text-accent">avec précision</span>.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
              <Link to="/contact" className="btn-primary flex justify-center text-center">
                Démarrer le Projet
              </Link>
              <button className="btn-outline-white flex justify-center text-center">
                Télécharger la Brochure
              </button>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
