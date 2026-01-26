// pages/HomePage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

const HomePage: React.FC = () => {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50 dark:bg-bg-dark">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Disponible pour de nouveaux projets
            </div>
            <h1 className="text-5xl lg:text-8xl font-bold font-display leading-[1.05] mb-8 tracking-tighter">
              Je conçois des <br/>
              <span className="text-gradient italic font-serif font-normal">interfaces</span> <br/>
              professionnelles.
            </h1>
            <p className="text-lg lg:text-xl text-slate-500 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
              Expert Fullstack spécialisé en <span className="font-bold text-slate-900 dark:text-white">React, FastAPI et Django</span>. 
              Je transforme vos idées complexes en produits numériques d'exception.
            </p>
            <div className="flex flex-col sm:row gap-4">
             
             
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10 p-4 bg-white dark:bg-card-dark rounded-[3rem] shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-[4/5]">
              <img 
                src="https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/profil.jpg" 
                alt="Portrait Arsène DJIVOEDO" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-slate-900/80 to-transparent">
                 <p className="text-white italic text-lg leading-snug">
                    "Je transforme vos visions complexes en expériences utilisateur fluides et mémorables."
                </p>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 blur-[100px] rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-slate-200 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold font-display text-primary mb-2">30+</div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400">Projets réalisés</div>
            </div>
            <div>
              <div className="text-5xl font-bold font-display text-primary mb-2">99%</div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400">Satisfaction client</div>
            </div>
            <div>
              <div className="text-5xl font-bold font-display text-primary mb-2">100%</div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400">Interfaces modernes</div>
            </div>
            <div>
              <div className="text-5xl font-bold font-display text-primary mb-2">24/7</div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400">Support réactif</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projets" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <h4 className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4">Mes Réalisations</h4>
              <h2 className="text-5xl lg:text-7xl font-bold font-display tracking-tight text-slate-900 dark:text-white">
                Projets <span className="italic font-serif font-normal">Sélectifs</span>
              </h2>
            </div>
            <p className="text-slate-500 text-lg max-w-sm mb-2">
              Chaque projet possède son identité propre et une image qui lui est dédiée.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project) => (
              <Link 
                key={project.id} 
                to={`/project/${project.id}`}
                className="group relative flex flex-col bg-white dark:bg-card-dark rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* CORRECTION ICI : Utilisation de project.thumbnail au lieu d'une image fixe */}
                  <img 
                    src={project.thumbnail} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-6 left-6 flex gap-2">
                    {project.tags.slice(0, 1).map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-[10px] font-bold text-white uppercase rounded-full border border-white/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1 block">{project.category}</span>
                      <h3 className="text-2xl font-bold font-display group-hover:text-primary transition-colors">{project.title}</h3>
                    </div>
                    <span className="text-slate-400 text-sm font-bold">{project.year}</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-8">
                    {project.description}
                  </p>
                  <div className="flex items-center text-primary font-extrabold text-xs tracking-[0.2em] group-hover:gap-3 transition-all">
                    DÉCOUVRIR LE PROJET
                    <span className="material-symbols-outlined text-sm font-bold">east</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="competences" className="py-32 bg-slate-100 dark:bg-white/5 border-y border-slate-200 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h4 className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4">Expertise Technique</h4>
            <h2 className="text-4xl lg:text-6xl font-bold font-display mb-8 leading-tight">L'excellence au service de l'innovation.</h2>
            <p className="text-slate-500 text-lg mb-10 leading-relaxed">
              Mon stack technologique est choisi pour sa performance, sa fiabilité et sa capacité à offrir des expériences utilisateur fluides sur tous les supports.
            </p>
            <div className="space-y-6">
               {[
                 { icon: '', title: 'Frontend Development', desc: 'React, Vue, Next.js, Framer Motion.' },
                 { icon: 'database', title: 'Backend & APIs', desc: 'FastAPI, Django, Node.js, PostgreSQL.' },
                 { icon: 'cloud', title: 'DevOps & Infrastructure', desc: 'Docker, AWS, CI/CD, Vercel.' }
               ].map((skill, i) => (
                 <div key={i} className="flex items-start gap-6 p-6 bg-white dark:bg-card-dark rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all group">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">{skill.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">{skill.title}</h4>
                      <p className="text-slate-500 text-sm">{skill.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-8 bg-white dark:bg-card-dark rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center shadow-sm">
               <img src="data:image/png;base64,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" alt="React" className="w-16 h-16 mb-5"/>
               <span className="font-bold">React.js</span>
            </div>
            <div className="p-8 bg-white dark:bg-card-dark rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center shadow-sm">
               <img src="data:image/jpeg;base64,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" alt="Python" className="w-16 h-16 mb-4"/>
               <span className="font-bold">Python</span>
            </div>
            <div className="p-8 bg-white dark:bg-card-dark rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center shadow-sm">
               <img src="data:image/png;base64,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" alt="Django" className="w-16 h-16 mb-4 dark:invert"/>
               <span className="font-bold">Django</span>
            </div>
            <div className="p-8 bg-white dark:bg-card-dark rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center shadow-sm">
               <img src="data:image/png;base64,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" alt="Tailwind" className="w-16 h-16 mb-4"/>
               <span className="font-bold">Tailwind</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
