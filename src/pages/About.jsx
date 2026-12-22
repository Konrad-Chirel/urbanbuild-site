import React, { useEffect } from 'react';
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

export default function About() {
  useEffect(() => {
    function animateValue(obj, start, end, duration) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.textContent = Math.floor(progress * (end - start) + start) + '+';
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = document.getElementById("year-counter");
          if (counter) animateValue(counter, 0, 10, 2000);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const counterElement = document.getElementById("year-counter");
    if (counterElement) observer.observe(counterElement);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="w-full pt-20 bg-white">
      <div className="flex flex-col w-full">
        {/* Banner Section */}
        <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden flex items-center justify-center bg-primary">
          <div className="absolute inset-0 z-0">
            <img alt="Our Collaborative Team" className="w-full h-full object-cover opacity-30" src="/assets_2/assets/img/hero/bg2.jpg" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent"></div>
          </div>
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="container relative z-10 mx-auto flex flex-col items-center text-center gap-4"
          >
            <motion.span variants={fadeUp} className="text-accent font-primary font-bold uppercase tracking-[0.3em] text-sm">Fondations d'Excellence</motion.span>
            <motion.h1 variants={fadeUp} className="h1 text-white">À Propos</motion.h1>
          </motion.div>
        </section>

        {/* Notre Histoire Section */}
        <section className="w-full py-16 md:py-24 bg-[#f9f9f9]">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Founder Photo */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                className="relative group h-[400px] md:h-[600px]"
              >
                <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 rounded-sm shadow-custom"></div>
                <div className="relative h-full overflow-hidden rounded-sm bg-gray-200">
                  <img className="w-full h-full object-cover" data-alt="Portrait of a visionary founder, a man in his late 50s with grey hair, wearing a clean navy work shirt, standing in front of a modern steel structure architectural site, soft morning light, professional and confident." src="/assets_2/assets/img/about/img.jpg" />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-accent p-8 hidden lg:block shadow-md">
                  <div className="flex flex-col items-center">
                    <span className="text-primary font-black text-6xl leading-none" id="year-counter">0</span>
                    <span className="text-primary font-primary font-bold uppercase tracking-widest text-xs mt-2">Années d'Expertise</span>
                  </div>
                </div>
              </motion.div>
              
              {/* Story Content */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
                className="flex flex-col gap-8"
              >
                <div className="flex flex-col gap-4">
                  <motion.span variants={fadeUp} className="text-accent font-primary font-bold uppercase tracking-widest flex items-center gap-4 text-sm">
                    <span className="h-[2px] w-12 bg-accent"></span> Notre Histoire
                  </motion.span>
                  <motion.h2 variants={fadeUp} className="h2 text-primary">Bâtir des Héritages Depuis 1994.</motion.h2>
                </div>
                <motion.div variants={fadeUp} className="flex flex-col gap-6 text-secondary text-lg">
                  <p>Ce qui a commencé comme un petit atelier d'ingénierie structurelle est devenu une force majeure de la précision architecturale et industrielle. UrbanBuild a été fondé sur la conviction que la construction ne se résume pas à déplacer de la terre et de l'acier — c'est la recherche incessante de l'intégrité structurelle et du design centré sur l'humain.</p>
                  <p>Aujourd'hui, nous sommes à la pointe de l'industrie, comblant le fossé entre les exigences industrielles robustes et les impératifs esthétiques de l'architecture moderne.</p>
                </motion.div>
                <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4 sm:gap-8 pt-8 border-t border-gray-200">
                  <div className="flex flex-col">
                    <span className="text-primary font-black text-3xl sm:text-4xl mb-1">500+</span>
                    <span className="text-secondary font-primary font-bold uppercase text-[10px] sm:text-xs tracking-wider">Projets Livrés</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-primary font-black text-3xl sm:text-4xl mb-1">24</span>
                    <span className="text-secondary font-primary font-bold uppercase text-[10px] sm:text-xs tracking-wider">Prix de l'Industrie</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="w-full py-16 md:py-24 bg-primary text-white">
          <div className="container mx-auto">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16"
            >
              <h2 className="h2 max-w-xl text-white normal-case text-3xl md:text-[36px] xl:text-[46px]">Les piliers sur lesquels nous reposons</h2>
              <p className="text-white/70 text-lg max-w-sm mb-2">Nos valeurs sont plus que des mots ; ce sont les supports structurels de chaque projet.</p>
            </motion.div>
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {[
                { icon: "architecture", title: "Qualité", desc: "Des normes intransigeantes pour chaque boulon, poutre et plan que nous manipulons." },
                { icon: "handshake", title: "Confiance", desc: "Une communication transparente et une honnêteté radicale, de la visite du site à la remise." },
                { icon: "schedule", title: "Temps", desc: "Une planification précise qui respecte vos délais sans faire de compromis sur la qualité." },
                { icon: "health_and_safety", title: "Sécurité", desc: "Une culture de la protection qui garantit que chaque travailleur rentre chez lui sain et sauf." }
              ].map((val, i) => (
                <motion.div key={i} variants={fadeUp} className="bg-white/5 p-8 flex flex-col gap-6 hover:bg-white/10 transition-colors border-t-4 border-accent shadow-sm">
                  <span className="material-symbols-outlined text-accent text-5xl">{val.icon}</span>
                  <div>
                    <h4 className="h4 text-white mb-3">{val.title}</h4>
                    <p className="text-white/70">{val.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-16 md:py-24 bg-accent px-4">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="container mx-auto text-center flex flex-col items-center gap-10"
          >
            <h2 className="h2 text-primary max-w-3xl normal-case text-3xl md:text-[36px] xl:text-[46px]">Prêt à commencer votre projet architectural ?</h2>
            <Link to="/contact" className="bg-primary text-white font-bold uppercase tracking-wider text-sm md:text-base px-6 py-4 md:px-10 md:py-5 hover:bg-white hover:text-primary transition-colors flex items-center gap-3 shadow-custom w-full sm:w-auto justify-center">
              TRAVAILLEZ AVEC NOUS
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
