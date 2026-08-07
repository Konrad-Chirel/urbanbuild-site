import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const servicesData = [
  {
    id: 'construction',
    name: 'Construction',
    icon: 'business',
    title: 'Services de Construction',
    desc: 'Nous fournissons des services de construction complets, conçus pour livrer vos projets à temps, dans le respect du budget, et avec un engagement inébranlable envers la qualité et la sécurité.',
    features: ['Bâtiments Résidentiels', 'Bureaux Commerciaux', 'Installations Industrielles', 'Planification de Site', 'Conception Structurelle', 'Gestion Globale'],
    imgs: ['/assets_2/assets/img/services/thumb-1.jpg', '/assets_2/assets/img/services/thumb-2.jpg']
  },
  {
    id: 'renovation',
    name: 'Rénovation',
    icon: 'home_repair_service',
    title: 'Rénovation et Modernisation',
    desc: 'Transformez vos espaces existants avec nos services de rénovation de haute qualité. Nous allions l\'esthétique moderne à la robustesse fonctionnelle.',
    features: ['Rénovation Intérieure', 'Modernisation de Façade', 'Amélioration Énergétique', 'Mise aux Normes', 'Extensions', 'Finitions Premium'],
    imgs: ['/assets_2/assets/img/services/thumb-3.jpg', '/assets_2/assets/img/services/thumb-4.jpg']
  },
  {
    id: 'restoration',
    name: 'Restauration',
    icon: 'architecture',
    title: 'Restauration du Patrimoine',
    desc: 'Préservez l\'histoire avec nos services spécialisés dans la restauration de bâtiments anciens et patrimoniaux, utilisant des techniques traditionnelles adaptées.',
    features: ['Maçonnerie Ancienne', 'Travail du Bois', 'Reproduction de Détails', 'Consolidation', 'Respect Architecturale', 'Matériaux d\'Époque'],
    imgs: ['/assets_2/assets/img/services/thumb-5.jpg', '/assets_2/assets/img/services/thumb-6.jpg']
  },
  {
    id: 'consulting',
    name: 'Consulting',
    icon: 'support_agent',
    title: 'Consulting et Ingénierie',
    desc: 'Profitez de notre expertise technique pour la faisabilité, l\'optimisation des coûts et le suivi complet de vos projets complexes.',
    features: ['Études de Faisabilité', 'Audit Structurel', 'Gestion des Risques', 'Optimisation Budget', 'Suivi de Chantier', 'Conseils Juridiques'],
    imgs: ['/assets_2/assets/img/services/thumb-2.jpg', '/assets_2/assets/img/services/thumb-5.jpg']
  }
];

const AnimatedCounter = ({ value, suffix = "", prefix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const duration = 2000; // 2 seconds
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * value));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
};

const Home = () => {
  const [openFaq, setOpenFaq] = useState(-1);
  const [activeService, setActiveService] = useState('construction');

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  const activeServiceData = servicesData.find(s => s.id === activeService);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="h-[80vh] min-h-[600px] relative overflow-hidden bg-primary flex items-center">
        <div className="absolute inset-0 z-0">
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="w-full h-full bg-cover bg-center opacity-60" 
            style={{ backgroundImage: "url('/assets_2/assets/img/hero/bg.jpg')" }}>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 mx-auto">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-[700px] flex flex-col items-start gap-6"
          >
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl md:text-[54px] lg:text-[60px] font-primary font-black uppercase text-white leading-[1.1]">
              CONSTRUIRE DES<br/>
              SOLUTIONS<br/>
              <span className="text-accent">ROBUSTES</span> ET<br/>
              DURABLES
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/80 text-base md:text-xl max-w-xl">
              De la conception à l'achèvement, nous veillons à ce que chaque détail soit optimisé pour la solidité et l'endurance.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-row gap-2 sm:gap-4 pt-4 w-full md:w-auto">
              <Link to="/projects" className="flex-1 md:flex-none bg-accent text-primary font-bold uppercase tracking-wider text-[11px] sm:text-base px-2 sm:px-8 py-3 sm:py-4 border-2 border-accent hover:bg-transparent hover:text-accent transition-colors text-center whitespace-nowrap">
                Nos Projets
              </Link>
              <Link to="/contact" className="flex-1 md:flex-none border-2 border-white text-white font-bold uppercase tracking-wider text-[11px] sm:text-base px-2 sm:px-8 py-3 sm:py-4 hover:bg-white hover:text-primary transition-colors text-center whitespace-nowrap">
                Nous Contacter
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-2 md:order-1"
            >
              <motion.h2 variants={fadeUp} className="h2 mb-6 text-primary">À Propos de Nous</motion.h2>
              <motion.p variants={fadeUp} className="mb-6 text-secondary text-lg">
                Chez UrbanBuild, nous croyons que chaque brique posée est une promesse tenue. Notre approche combine les techniques traditionnelles du bâtiment avec les innovations structurelles les plus modernes pour garantir une pérennité absolue.
              </motion.p>
              <motion.p variants={fadeUp} className="mb-8 text-secondary text-lg">
                Forts de plus de 17 ans d'expérience, nous avons bâti notre réputation sur l'excellence, la sécurité et le respect strict des délais sur tous nos chantiers.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link to="/about" className="inline-block bg-primary text-white font-bold uppercase tracking-wider px-8 py-4 hover:bg-primary/90 transition-colors">
                  En Savoir Plus
                </Link>
              </motion.div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
              className="order-1 md:order-2 h-[500px] relative"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center rounded-sm shadow-custom" 
                style={{ backgroundImage: "url('/assets_2/assets/img/about/img.jpg')" }}>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. STATS SECTION */}
      <section className="py-20 bg-[#111] text-white border-y border-white/5 shadow-inner">
        <div className="container mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center"
          >
            <motion.div variants={fadeUp} className="flex flex-col items-center">
              <span className="text-5xl md:text-[64px] leading-none font-primary font-black text-accent mb-4 tracking-tighter" style={{ textShadow: '2px 4px 0px rgba(0,0,0,0.5)' }}>
                <AnimatedCounter value={100} suffix="%" />
              </span>
              <span className="font-primary font-bold uppercase text-sm tracking-widest text-white/90">Satisfaction</span>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col items-center">
              <span className="text-5xl md:text-[64px] leading-none font-primary font-black text-accent mb-4 tracking-tighter" style={{ textShadow: '2px 4px 0px rgba(0,0,0,0.5)' }}>
                <AnimatedCounter value={530} suffix="+" />
              </span>
              <span className="font-primary font-bold uppercase text-sm tracking-widest text-white/90">Projets Livrés</span>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col items-center">
              <span className="text-5xl md:text-[64px] leading-none font-primary font-black text-accent mb-4 tracking-tighter" style={{ textShadow: '2px 4px 0px rgba(0,0,0,0.5)' }}>
                <AnimatedCounter value={17} suffix="+" />
              </span>
              <span className="font-primary font-bold uppercase text-sm tracking-widest text-white/90">Années d'Expérience</span>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col items-center">
              <span className="text-5xl md:text-[64px] leading-none font-primary font-black text-accent mb-4 tracking-tighter" style={{ textShadow: '2px 4px 0px rgba(0,0,0,0.5)' }}>
                <AnimatedCounter value={24} suffix="/7" />
              </span>
              <span className="font-primary font-bold uppercase text-sm tracking-widest text-white/90">Support Client</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. SERVICES SECTION (TABBED) */}
      <section className="py-24 bg-[#f9f9f9]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Tabs Sidebar */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {servicesData.map(service => {
                const isActive = activeService === service.id;
                return (
                  <button 
                    key={service.id}
                    onClick={() => setActiveService(service.id)}
                    className={`flex items-center gap-6 p-4 bg-white shadow-sm transition-all hover:-translate-y-1 ${isActive ? 'ring-2 ring-primary' : ''}`}
                  >
                    <div className={`w-16 h-16 flex-shrink-0 flex items-center justify-center transition-colors ${isActive ? 'bg-primary text-white' : 'bg-accent text-primary'}`}>
                      <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                    </div>
                    <span className="font-primary font-bold uppercase tracking-wider text-primary text-left">
                      {service.name}
                    </span>
                  </button>
                )
              })}
            </div>
            
            {/* Tab Content */}
            <div className="lg:col-span-8 bg-white p-10 lg:p-14 shadow-sm min-h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeServiceData.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col h-full"
                >
                  <div className="flex flex-col md:flex-row gap-8 mb-8">
                    {/* Images Column */}
                    <div className="md:w-1/3 flex flex-col gap-4">
                      {activeServiceData.imgs.map((img, idx) => (
                        <div key={idx} className="w-full aspect-[4/3] overflow-hidden bg-gray-200">
                          <img src={img} alt={`${activeServiceData.name} image ${idx + 1}`} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                    {/* Text Column */}
                    <div className="md:w-2/3">
                      <h3 className="h3 text-primary mb-6">{activeServiceData.title}</h3>
                      <p className="text-secondary text-lg mb-8 leading-relaxed">
                        {activeServiceData.desc}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-10">
                        {activeServiceData.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-primary font-primary">
                            <span className="material-symbols-outlined text-accent text-sm">check_circle</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link to="/services" className="inline-flex items-center bg-accent text-primary font-bold uppercase tracking-wider pl-8 pr-2 py-2 w-max hover:bg-primary hover:text-white transition-colors group">
                        <span className="mr-6 py-2">EN SAVOIR PLUS</span>
                        <div className="bg-primary text-white group-hover:bg-accent group-hover:text-primary w-10 h-10 flex items-center justify-center transition-colors">
                          <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WORK/PROJECTS SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex flex-col items-center text-center mb-16"
          >
            <span className="text-accent font-primary font-bold uppercase tracking-widest text-sm mb-4">Portfolio</span>
            <h2 className="h2 text-primary mb-4">Découvrez Nos Projets</h2>
            <div className="w-16 h-1 bg-accent mx-auto"></div>
          </motion.div>
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <Carousel>
              {/* Project Item */}
              <div className="group relative aspect-[4/3] overflow-hidden cursor-pointer h-full">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('/assets_2/assets/img/work/construction.jpg')" }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-accent font-bold uppercase text-sm mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">CONSTRUCTION</span>
                  <h3 className="h3 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Centre d'Affaires</h3>
                </div>
              </div>
              {/* Project Item */}
              <div className="group relative aspect-[4/3] overflow-hidden cursor-pointer h-full">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('/assets_2/assets/img/work/renovation.jpg')" }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-accent font-bold uppercase text-sm mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">RÉNOVATION</span>
                  <h3 className="h3 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Loft Industriel</h3>
                </div>
              </div>
              {/* Project Item */}
              <div className="group relative aspect-[4/3] overflow-hidden cursor-pointer h-full">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('/assets_2/assets/img/work/restoration.jpg')" }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-accent font-bold uppercase text-sm mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">RESTAURATION</span>
                  <h3 className="h3 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Bâtiment Historique</h3>
                </div>
              </div>
              {/* Project Item */}
              <div className="group relative aspect-[4/3] overflow-hidden cursor-pointer h-full">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('/assets_2/assets/img/work/consulting.jpg')" }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-accent font-bold uppercase text-sm mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">CONSULTING</span>
                  <h3 className="h3 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Planification Urbaine</h3>
                </div>
              </div>
            </Carousel>
          </motion.div>
        </div>
      </section>

      {/* 6. FAQ SECTION (CENTERED LAYOUT) */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-[900px]">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-primary font-black text-primary mb-6 tracking-tight">Des questions ? Nous avons les réponses</h2>
            <p className="text-secondary text-lg max-w-2xl mx-auto">
              Consultez les réponses aux questions les plus fréquemment posées par nos clients concernant nos processus de construction et de gestion de projet.
            </p>
          </motion.div>
          
          <div className="space-y-6">
            {[
              { q: "Combien de temps dure un projet de construction en général ?", a: "La durée dépend de la complexité du projet. En moyenne, une construction neuve prend entre 10 et 14 mois. Nous fournissons un calendrier détaillé lors de l'estimation." },
              { q: "Ai-je besoin de permis pour mon projet ?", a: "Oui, la plupart des projets nécessitent des permis. Notre équipe s'occupe de toutes les démarches administratives pour vous." },
              { q: "Quels matériaux utilisez-vous ?", a: "Nous utilisons exclusivement des matériaux certifiés de haute qualité, privilégiant les solutions durables et respectueuses de l'environnement." },
              { q: "Puis-je apporter des modifications une fois la construction commencée ?", a: "Oui, nous pouvons accommoder certaines modifications. Toutefois, des changements tardifs peuvent affecter le budget et les délais prévus." },
              { q: "Combien coûtera mon projet de construction ?", a: "Le coût varie selon de nombreux facteurs (taille, matériaux, finitions). Nous établissons un devis transparent et détaillé avant tout commencement." }
            ].map((faq, i) => (
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                key={i} 
                className="border-b border-gray-200 pb-4"
              >
                <div className="flex justify-between items-start gap-4 cursor-pointer group" onClick={() => toggleFaq(i)}>
                  <h4 className="font-primary font-bold text-base md:text-xl text-primary/80 group-hover:text-primary transition-colors pr-2">
                    {faq.q}
                  </h4>
                  <div className="bg-accent w-10 h-10 flex-shrink-0 flex items-center justify-center transition-transform duration-300 mt-1">
                    <span className="material-symbols-outlined text-primary font-bold text-lg">
                      {openFaq === i ? 'close' : 'add'}
                    </span>
                  </div>
                </div>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 text-secondary text-sm md:text-lg">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
