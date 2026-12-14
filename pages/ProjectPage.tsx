// pages/ProjectPage.tsx
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { projects } from '../data/projects';

const ProjectPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  if (!project) return <Navigate to="/" />;

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-primary font-bold text-xs uppercase tracking-widest mb-12 transition-colors"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Retour au portfolio
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-end mb-20">
          <div>
            <span className="text-primary font-bold text-sm tracking-[0.2em] uppercase mb-4 block">
              {project.category} — {project.year}
            </span>
            <h1 className="text-5xl md:text-8xl font-bold font-display leading-none tracking-tighter mb-8">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-3">
              {project.tags.map(tag => (
                <span key={tag} className="px-4 py-1.5 bg-slate-200 dark:bg-slate-800 text-xs font-bold rounded-full text-slate-600 dark:text-slate-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-4">
            {project.url ? (
              <a 
                href={project.url} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 lg:flex-none text-center px-10 py-5 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/25 hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                VISITER LE SITE <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
            ) : (
              <span className="flex-1 lg:flex-none text-center px-10 py-5 border border-slate-300 dark:border-slate-800 font-bold rounded-2xl text-slate-500 flex items-center justify-center gap-2">
                BIENTÔT EN LIGNE
              </span>
            )}
            {project.designUrl && (
              <a 
                href={project.designUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 lg:flex-none text-center px-10 py-5 border border-slate-300 dark:border-slate-800 font-bold rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
              >
                VOIR LE DESIGN
              </a>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 mb-32">
          <div className="lg:col-span-2">
            <img 
              src={project.thumbnail} 
              alt={project.title} 
              className="w-full rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-6">À propos du projet</h3>
            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
              {project.longDescription}
            </p>
          </div>
        </div>

        <div className="mb-32">
          <div className="text-center mb-20">
            <h4 className="text-primary font-bold text-xs uppercase tracking-widest mb-4">Captures d'écran</h4>
            <h2 className="text-4xl font-bold font-display">Immersion Visuelle</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {project.screenshots.map((src, i) => (
              <div key={i} className="group overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg">
                <img 
                  src={src} 
                  alt={`Screenshot ${i + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Next Project Suggestion */}
        <div className="py-20 border-t border-slate-200 dark:border-slate-900 flex flex-col items-center text-center">
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-4">Projet Suivant</h4>
            <Link 
              to={`/project/${projects[(projects.indexOf(project) + 1) % projects.length].id}`}
              className="group"
            >
              <h2 className="text-4xl md:text-6xl font-bold font-display group-hover:text-primary transition-colors">
                {projects[(projects.indexOf(project) + 1) % projects.length].title}
              </h2>
              <div className="flex justify-center mt-6">
                 <span className="material-symbols-outlined text-4xl text-slate-300 group-hover:text-primary transition-colors group-hover:translate-x-4">east</span>
              </div>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
