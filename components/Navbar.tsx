
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-slate-200 dark:border-slate-800 py-4 transition-all">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined font-bold">diamond</span>
          </div>
          <span className="text-xl font-bold tracking-tight">DJIVOEDO <span className="text-primary">Arsène</span></span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400">
         
         
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
