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

export default function Services() {
  return (
    <main className="w-full pt-20">
      <div className="flex flex-col w-full">
        {/* Section 1: Hero Banner */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center overflow-hidden bg-primary">
          <div className="absolute inset-0 z-0">
            <img alt="Professional construction team collaborating over blueprints" className="w-full h-full object-cover opacity-40" src="/assets_2/assets/img/hero/bg2.jpg" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
          </div>
          <div className="container relative z-10 mx-auto">
            <motion.div 
              initial="hidden" animate="visible" variants={staggerContainer}
              className="flex flex-col gap-4 max-w-2xl"
            >
              <motion.nav variants={fadeUp} className="flex items-center gap-2 text-accent font-primary font-bold text-xs uppercase tracking-widest">
                <Link className="hover:text-white transition-colors" to="/">Accueil</Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-white/60">Services</span>
              </motion.nav>
              <motion.h1 variants={fadeUp} className="h1 text-white uppercase leading-none">
                Nos <span className="text-accent">Services</span>
              </motion.h1>
              <motion.div variants={fadeUp} className="w-24 h-1 bg-accent mt-4"></motion.div>
            </motion.div>
          </div>
          {/* Structural Accent */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none hidden md:block">
            <svg fill="none" height="400" viewBox="0 0 100 100" width="400" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 0L93.3013 25V75L50 100L6.69873 75V25L50 0Z" stroke="white" strokeWidth="0.5"></path>
            </svg>
          </div>
        </section>

        {/* Section 2: Zigzag Services */}
        <section className="py-24 bg-white">
          <div className="container mx-auto flex flex-col gap-32">
            
            {/* Block 01: Construction Neuve */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                className="lg:col-span-7 relative group"
              >
                <div className="absolute -inset-4 bg-accent translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 rounded-sm shadow-md"></div>
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-gray-200">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="High-end modern architectural residential construction, clean lines, concrete and wood textures, bright daylight, professional architectural photography style." src="/assets_2/assets/img/services/thumb-3.jpg" />
                </div>
              </motion.div>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
                className="lg:col-span-5 flex flex-col gap-6 lg:pl-12"
              >
                <motion.span variants={fadeUp} className="font-primary font-black text-7xl text-gray-200 leading-none">01</motion.span>
                <motion.h2 variants={fadeUp} className="h2 text-primary -mt-8">Construction Neuve</motion.h2>
                <motion.p variants={fadeUp} className="text-secondary text-lg">Nous donnons vie aux visions architecturales avec une ingénierie de précision et un savoir-faire supérieur. De la première pierre à l'inspection finale, notre processus de construction neuve est sans faille.</motion.p>
                <motion.ul variants={fadeUp} className="flex flex-col gap-3">
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Design Architectural Sur Mesure
                  </li>
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Ingénierie Structurelle
                  </li>
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Gestion de Projet Complète
                  </li>
                </motion.ul>
                <motion.div variants={fadeUp}>
                  <Link className="btn-primary mt-4 inline-block" to="/contact">
                    Discutez de Votre Projet
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Block 02: Rénovation */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
                className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-6 lg:pr-12"
              >
                <motion.span variants={fadeUp} className="font-primary font-black text-7xl text-gray-200 leading-none">02</motion.span>
                <motion.h2 variants={fadeUp} className="h2 text-primary -mt-8">Rénovation</motion.h2>
                <motion.p variants={fadeUp} className="text-secondary text-lg">Préserver le caractère tout en insufflant des performances modernes. Nos experts en rénovation gèrent des améliorations structurelles complexes et des finitions intérieures raffinées.</motion.p>
                <motion.ul variants={fadeUp} className="flex flex-col gap-3">
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Restauration du Patrimoine
                  </li>
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Aménagements Intérieurs Haut de Gamme
                  </li>
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Mises à Niveau d'Efficacité Énergétique
                  </li>
                </motion.ul>
                <motion.div variants={fadeUp}>
                  <Link className="btn-primary mt-4 inline-block" to="/contact">
                    Discutez de Votre Projet
                  </Link>
                </motion.div>
              </motion.div>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                className="lg:col-span-7 order-1 lg:order-2 relative group"
              >
                <div className="absolute -inset-4 bg-accent -translate-x-4 translate-y-4 -z-10 transition-transform group-hover:-translate-x-2 group-hover:translate-y-2 rounded-sm shadow-md"></div>
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-gray-200">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Sophisticated home renovation in progress, exposed brick walls, modern steel beams being installed, warm interior lighting, dust motes in sunlight." src="/assets_2/assets/img/services/thumb-4.jpg" />
                </div>
              </motion.div>
            </div>

            {/* Block 03: Résidences Collectives */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                className="lg:col-span-7 relative group"
              >
                <div className="absolute -inset-4 bg-accent translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 rounded-sm shadow-md"></div>
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-gray-200">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Modern multi-family residential complex, stylish balcony details, contemporary urban architecture, blue hour lighting, landscaping integrated into the structure." src="/assets_2/assets/img/services/thumb-5.jpg" />
                </div>
              </motion.div>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
                className="lg:col-span-5 flex flex-col gap-6 lg:pl-12"
              >
                <motion.span variants={fadeUp} className="font-primary font-black text-7xl text-gray-200 leading-none">03</motion.span>
                <motion.h2 variants={fadeUp} className="h2 text-primary -mt-8">Résidences Collectives</motion.h2>
                <motion.p variants={fadeUp} className="text-secondary text-lg">Développer des communautés avec une intégrité structurelle et une esthétique moderne. Nous maximisons le potentiel du site sans compromettre la qualité de vie.</motion.p>
                <motion.ul variants={fadeUp} className="flex flex-col gap-3">
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Développement Stratégique de Site
                  </li>
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Options de Construction Modulaire
                  </li>
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Gestion Réglementaire et Permis
                  </li>
                </motion.ul>
                <motion.div variants={fadeUp}>
                  <Link className="btn-primary mt-4 inline-block" to="/contact">
                    Discutez de Votre Projet
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Block 04: Espaces Commerciaux */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
                className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-6 lg:pr-12"
              >
                <motion.span variants={fadeUp} className="font-primary font-black text-7xl text-gray-200 leading-none">04</motion.span>
                <motion.h2 variants={fadeUp} className="h2 text-primary -mt-8">Espaces Commerciaux</motion.h2>
                <motion.p variants={fadeUp} className="text-secondary text-lg">Des environnements d'affaires fonctionnels, évolutifs et visuellement percutants. Des pôles industriels aux coquilles de boutiques de vente au détail.</motion.p>
                <motion.ul variants={fadeUp} className="flex flex-col gap-3">
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Construction à Ossature Métallique
                  </li>
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> Réutilisation Adaptative
                  </li>
                  <li className="flex items-center gap-3 font-primary font-bold text-primary uppercase text-xs tracking-wider">
                    <span className="w-2 h-2 bg-accent"></span> LEED & Bâtiment Durable
                  </li>
                </motion.ul>
                <motion.div variants={fadeUp}>
                  <Link className="btn-primary mt-4 inline-block" to="/contact">
                    Discutez de Votre Projet
                  </Link>
                </motion.div>
              </motion.div>
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                className="lg:col-span-7 order-1 lg:order-2 relative group"
              >
                <div className="absolute -inset-4 bg-accent -translate-x-4 translate-y-4 -z-10 transition-transform group-hover:-translate-x-2 group-hover:translate-y-2 rounded-sm shadow-md"></div>
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-gray-200">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Expansive commercial office lobby with industrial steel accents, floor-to-ceiling glass, polished concrete floors, minimalist furniture, high-end professional atmosphere." src="/assets_2/assets/img/services/thumb-6.jpg" />
                </div>
              </motion.div>
            </div>
            
          </div>
        </section>

        {/* Section 3: Why Choose Us */}
        <section className="py-24 bg-[#f9f9f9]">
          <div className="container mx-auto">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
              className="flex flex-col gap-4 mb-16"
            >
              <motion.h3 variants={fadeUp} className="font-primary font-bold text-accent uppercase tracking-[0.3em] text-sm">L'Excellence Définie</motion.h3>
              <motion.h2 variants={fadeUp} className="h2 text-primary normal-case text-3xl md:text-[36px] xl:text-[46px]">Pourquoi UrbanBuild ?</motion.h2>
            </motion.div>
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {[
                { icon: "groups", title: "Équipe Qualifiée", desc: "Ingénieurs et artisans avec plus de 25 ans d'expérience sur le terrain." },
                { icon: "history", title: "Délais Stricts", desc: "Planification précise du projet pour assurer une livraison dans les temps sans compromis." },
                { icon: "architecture", title: "Matériaux Premium", desc: "Approvisionnement exclusif en matériaux de haute qualité pour une longévité durable." },
                { icon: "verified_user", title: "Garantie de 10 Ans", desc: "Nous garantissons chaque soudure, poutre et finition pendant une décennie." }
              ].map((feature, i) => (
                <motion.div key={i} variants={fadeUp} className="bg-white p-10 flex flex-col gap-6 relative group overflow-hidden shadow-sm hover:shadow-custom transition-shadow">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 -translate-y-1/2 translate-x-1/2 rounded-full transition-transform group-hover:scale-150 duration-500"></div>
                  <span className="material-symbols-outlined text-[48px] text-accent" style={{ fontVariationSettings: "'FILL' 1" }}>{feature.icon}</span>
                  <h4 className="h4 text-primary">{feature.title}</h4>
                  <p className="text-secondary">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Section 4: CTA Banner */}
        <section className="py-24 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="grid grid-cols-12 h-full">
              {[...Array(12)].map((_, i) => (
                <div key={i} className={i !== 11 ? "border-r border-white" : ""}></div>
              ))}
            </div>
          </div>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="container mx-auto relative z-10"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
              <motion.div variants={fadeUp} className="flex flex-col gap-6 max-w-2xl">
                <h2 className="text-white font-primary font-black text-3xl lg:text-5xl leading-tight normal-case text-center lg:text-left">
                  Prêt à construire l'avenir de <span className="text-accent">votre héritage ?</span>
                </h2>
                <p className="text-white/70 text-lg">De la première esquisse à l'inspection finale, UrbanBuild est votre partenaire en précision architecturale.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center text-white/50 text-sm font-primary mt-6 lg:mt-0 justify-center lg:justify-start w-full lg:w-auto">
                <Link to="/contact" className="hover:text-accent transition-colors bg-white/10 px-6 py-3 sm:bg-transparent sm:px-0 sm:py-0 w-full sm:w-auto text-center rounded-sm sm:rounded-none">
                  Demander un Devis
                </Link>
                <Link to="/projects" className="hover:text-accent transition-colors bg-white/10 px-6 py-3 sm:bg-transparent sm:px-0 sm:py-0 w-full sm:w-auto text-center rounded-sm sm:rounded-none">
                  Notre Portfolio
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
