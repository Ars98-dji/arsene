
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-bg-dark border-t border-slate-200 dark:border-slate-900 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-sm font-bold">diamond</span>
              </div>
              <span className="text-lg font-bold tracking-tight">Arsène Djivoedo</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Excellence technique et vision artistique au service de vos projets digitaux les plus ambitieux.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 hover:border-primary text-slate-500 hover:text-primary transition-all">
                <span className="material-symbols-outlined text-lg italic">public</span>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 hover:border-primary text-slate-500 hover:text-primary transition-all">
                <span className="material-symbols-outlined text-lg">code</span>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 hover:border-primary text-slate-500 hover:text-primary transition-all">
                <span className="material-symbols-outlined text-lg text-primary font-bold">mail</span>
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-8 text-primary">Navigation</h5>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="/" className="hover:text-primary transition-colors">Accueil</Link></li>
             
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-8 text-primary">Spécialités</h5>
            <ul className="space-y-4 text-sm text-slate-500">
              <li>Développement React</li>
              <li>Architecture Next.js</li>
              <li>Design System Tailwind</li>
              <li>API & Backend Integration</li>
            </ul>
          </div>
          
          <div id="contact">
            <h5 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-8 text-primary">Contact</h5>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-sm">alternate_email</span>
                djivoedoarsene@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-sm">call</span>
                +229 01 46 42 47 87
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                Bénin, Afrique de l'Ouest
              </li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:row justify-between items-center pt-8 border-t border-slate-100 dark:border-slate-900 gap-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            © 2024 DJIVOEDO ARSÈNE. TOUS DROITS RÉSERVÉS.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-primary">Mentions Légales</a>
            <a href="#" className="hover:text-primary">Confidentialité</a>
           
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
