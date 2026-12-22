import React, { useState } from 'react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [mountedAt] = useState(() => Date.now());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (honeypot.trim().length > 0 || Date.now() - mountedAt < 1200) {
      return;
    }
    // Simulate sending data
    setIsSubmitted(true);
  };

  return (
    <main className="w-full pt-20">
      <div className="flex flex-col w-full">
        {/* Hero Section */}
        <section className="relative w-full h-[50vh] min-h-[400px] flex items-center overflow-hidden bg-primary">
          <div className="absolute inset-0 z-0">
            <div
              className="w-full h-full bg-cover bg-center opacity-40 transition-transform duration-1000 hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCU-3aFEDFRbMKGe18dviCmQcvlhkbmmCZZE8TEuf12vLfOkEzzuO5DG1rGtTh1GZOpQonrACj75nkDVYM6CjEXi33J5TAy-M7Dg5xby3WqCIKI8qAHi5P97bctoYd_zYA2Ou1Vp38ziBoDsrgoVIGVkHMLtKhKjy38ansnNmejHhSFRlpz-b3NhWud1GZttap7imSPGTjy5aPiW5oz1MYZIibhN13p3KEL0p57dpLzgwa7VHk5Vki5Yw')",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
          </div>
          <div className="container relative z-10 mx-auto">
            <div className="flex flex-col gap-4 max-w-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[2px] bg-accent"></div>
                <span className="text-accent font-primary font-bold uppercase tracking-[0.3em] text-sm">
                  NOUS CONTACTER
                </span>
              </div>
              <h1 className="h1 text-white">
                Contact
              </h1>
              <p className="text-white/80 text-lg">
                Discutons de votre projet et transformons votre vision en un chef-d'œuvre structurel.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content Section */}
        <section className="container mx-auto py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Request Form */}
            <div className="lg:col-span-7 flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <h2 className="h2 text-primary">Demander un Devis Gratuit</h2>
                <p className="text-secondary text-lg">
                  Remplissez les détails de votre projet ci-dessous et nos experts vous répondront sous 24 heures ouvrées.
                </p>
              </div>
              {isSubmitted ? (
                <div className="bg-primary p-12 text-center text-white shadow-custom flex flex-col items-center justify-center gap-6 border-t-4 border-accent h-full min-h-[400px]">
                  <span className="material-symbols-outlined text-accent text-[80px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                  <h3 className="h3 text-white">Demande Envoyée !</h3>
                  <p className="text-white/80 text-lg max-w-md">
                    Merci pour votre confiance. L'un de nos experts étudiera votre demande et vous contactera très rapidement.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 border-2 border-white text-white font-bold uppercase tracking-wider px-8 py-3 hover:bg-white hover:text-primary transition-colors"
                  >
                    Nouvelle Demande
                  </button>
                </div>
              ) : (
                <form className="flex flex-col gap-8" id="contact-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="sr-only"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="font-primary font-bold uppercase text-sm tracking-wider text-primary">
                      Prénom
                    </label>
                    <input
                      className="bg-transparent border-b-2 border-gray-300 focus:border-accent outline-none py-3 text-primary transition-colors placeholder:text-gray-400"
                      placeholder="Jean"
                      type="text"
                      maxLength={80}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-primary font-bold uppercase text-sm tracking-wider text-primary">
                      Nom
                    </label>
                    <input
                      className="bg-transparent border-b-2 border-gray-300 focus:border-accent outline-none py-3 text-primary transition-colors placeholder:text-gray-400"
                      placeholder="Dupont"
                      type="text"
                      maxLength={80}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="font-primary font-bold uppercase text-sm tracking-wider text-primary">
                      Adresse Email
                    </label>
                    <input
                      className="bg-transparent border-b-2 border-gray-300 focus:border-accent outline-none py-3 text-primary transition-colors placeholder:text-gray-400"
                      placeholder="jean.dupont@email.com"
                      type="email"
                      maxLength={160}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-primary font-bold uppercase text-sm tracking-wider text-primary">
                      Numéro de Téléphone
                    </label>
                    <input
                      className="bg-transparent border-b-2 border-gray-300 focus:border-accent outline-none py-3 text-primary transition-colors placeholder:text-gray-400"
                      placeholder="+229 01 00 00 00 00"
                      type="tel"
                      maxLength={30}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="font-primary font-bold uppercase text-sm tracking-wider text-primary">
                      Type de Projet
                    </label>
                    <div className="relative">
                      <select defaultValue="" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-accent outline-none py-3 text-primary transition-colors appearance-none cursor-pointer" required>
                        <option disabled value="">
                          Sélectionnez une option
                        </option>
                        <option>Bâtiment Industriel</option>
                        <option>Développement Commercial</option>
                        <option>Rénovation Structurelle</option>
                        <option>Design Architectural</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                        expand_more
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-primary font-bold uppercase text-sm tracking-wider text-primary">
                      Budget Estimé
                    </label>
                    <div className="relative">
                      <select defaultValue="" className="w-full bg-transparent border-b-2 border-gray-300 focus:border-accent outline-none py-3 text-primary transition-colors appearance-none cursor-pointer" required>
                        <option disabled value="">
                          Sélectionnez un budget
                        </option>
                        <option>Moins de 50M FCFA</option>
                        <option>50M - 150M FCFA</option>
                        <option>150M - 500M FCFA</option>
                        <option>Plus de 500M FCFA</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                        expand_more
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-primary font-bold uppercase text-sm tracking-wider text-primary">
                    Message
                  </label>
                  <textarea
                    className="bg-transparent border-b-2 border-gray-300 focus:border-accent outline-none py-3 text-primary transition-colors placeholder:text-gray-400 resize-none"
                    placeholder="Décrivez brièvement votre projet ou vos exigences..."
                    rows="4"
                    maxLength={2000}
                    required
                  ></textarea>
                </div>
                <button className="bg-accent text-primary font-bold uppercase tracking-wider px-8 py-4 w-full sm:w-max mt-4 hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-3">
                  ENVOYER LA DEMANDE
                  <span className="material-symbols-outlined text-[20px]">send</span>
                </button>
              </form>
              )}
            </div>

            {/* Right: Info & Map */}
            <div className="lg:col-span-5 flex flex-col gap-12 mt-12 lg:mt-0">
              {/* Contact Card */}
              <div className="bg-primary p-6 sm:p-10 text-white flex flex-col gap-10 shadow-custom">
                <h3 className="h3 text-accent uppercase">Informations</h3>
                <div className="flex flex-col gap-8">
                  <div className="flex gap-6 items-start">
                    <span className="material-symbols-outlined text-accent text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      location_on
                    </span>
                    <div className="flex flex-col">
                      <span className="font-primary font-bold uppercase tracking-wider text-sm mb-1 text-white/50">Siège Social</span>
                      <p className="text-white/90">
                        Quartier Haie Vive<br />
                        Cotonou, Bénin
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <span className="material-symbols-outlined text-accent text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      call
                    </span>
                    <div className="flex flex-col">
                      <span className="font-primary font-bold uppercase tracking-wider text-sm mb-1 text-white/50">Téléphone</span>
                      <p className="text-white/90">+229 01 97 00 00 00</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <span className="material-symbols-outlined text-accent text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      mail
                    </span>
                    <div className="flex flex-col">
                      <span className="font-primary font-bold uppercase tracking-wider text-sm mb-1 text-white/50">Email</span>
                      <p className="text-white/90">contact@urbanbuild.fr</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <span className="material-symbols-outlined text-accent text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      schedule
                    </span>
                    <div className="flex flex-col">
                      <span className="font-primary font-bold uppercase tracking-wider text-sm mb-1 text-white/50">Heures d'ouverture</span>
                      <p className="text-white/90">
                        Lun - Ven: 08:00 - 18:00<br />
                        Sam: Sur rendez-vous
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-primary font-bold uppercase tracking-widest text-primary">
                    Localisation
                  </span>
                  <a className="text-accent font-bold uppercase text-[11px] flex items-center gap-1 hover:underline" href="https://maps.google.com/?q=Cotonou" target="_blank" rel="noopener noreferrer">
                    Ouvrir Maps <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                </div>
                <div className="relative w-full h-[320px] bg-gray-200 grayscale hover:grayscale-0 transition-all duration-700 shadow-sm">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDfMIm0mRqrLATLn6O7ryBeG06HONLoAvJXyYLK2RRpKzqDxnjDNJbXu66R8FqSu5cXPrEzRBGpxsqNb0Yr7mf3RNbEjMQyMMbyKUNP-VPpR3mrsIn6vAGWT714pykynznF-WNIxZ0laHqiq_qpfeJpb472ZEazrfoozPeCU2Bz1qzDdh4liFq9SVCET1U9ASSUk9C5HPyaEKol-i0XCTFgzbEn6O3AcUjVv96t-Zf5xAEWn_YGCtbwJw')" }}
                  ></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <span className="material-symbols-outlined text-accent text-[48px] drop-shadow-md" style={{ fontVariationSettings: "'FILL' 1" }}>
                      location_on
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-surface py-16 md:py-20 w-full overflow-hidden">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-6 p-8 bg-white shadow-custom hover:-translate-y-2 transition-transform duration-300 border-b-4 border-transparent hover:border-accent">
                <div className="text-accent font-black text-5xl">01</div>
                <h4 className="h4 text-primary">Précision Structurelle</h4>
                <p className="text-secondary">
                  Chaque joint, poutre et plan est vérifié minutieusement par notre équipe d'ingénieurs avant de commencer.
                </p>
              </div>
              <div className="flex flex-col gap-6 p-8 bg-white shadow-custom hover:-translate-y-2 transition-transform duration-300 border-b-4 border-transparent hover:border-accent">
                <div className="text-accent font-black text-5xl">02</div>
                <h4 className="h4 text-primary">Réponse Rapide</h4>
                <p className="text-secondary">
                  Nous comprenons les délais industriels. Attendez-vous à un devis détaillé sous 24 heures ouvrées.
                </p>
              </div>
              <div className="flex flex-col gap-6 p-8 bg-white shadow-custom hover:-translate-y-2 transition-transform duration-300 border-b-4 border-transparent hover:border-accent">
                <div className="text-accent font-black text-5xl">03</div>
                <h4 className="h4 text-primary">La Sécurité d'Abord</h4>
                <p className="text-secondary">
                  Notre objectif zéro incident est soutenu par une conformité stricte et des audits de sécurité quotidiens.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
