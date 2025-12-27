import { useEffect, useState } from 'react';

export default function ThemeToggle({ className = "fixed top-4 left-4" }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  return (
    <button 
      onClick={toggleTheme}
      className={`${className} group w-20 h-10 rounded-full z-50 transition-all duration-300 focus:outline-none`}
      aria-label="Toggle Theme"
    >
      {/* Liquid Glass Track */}
      <div className="absolute inset-0 rounded-full bg-slate-200/60 dark:bg-black/30 backdrop-blur-md border border-slate-300/60 dark:border-white/10 shadow-inner overflow-hidden transition-colors duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-transparent dark:from-white/10 dark:to-transparent opacity-50 pointer-events-none"></div>
      </div>

      {/* Glossy Thumb */}
      <div 
        className={`absolute top-1 left-1 w-8 h-8 rounded-full transform transition-transform duration-500 ease-spring
          ${isDark ? 'translate-x-10 bg-slate-800 border-slate-600' : 'translate-x-0 bg-white border-white'}
          flex items-center justify-center shadow-lg border border-opacity-50
        `}
        style={{
          background: isDark 
            ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' 
            : 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
          boxShadow: isDark
            ? 'inset -2px -2px 6px rgba(0,0,0,0.5), inset 2px 2px 6px rgba(255,255,255,0.1), 4px 4px 8px rgba(0,0,0,0.3)'
            : 'inset -2px -2px 6px rgba(0,0,0,0.05), inset 2px 2px 6px rgba(255,255,255,0.8), 2px 2px 8px rgba(0,0,0,0.1)'
        }}
      >
        {/* Thumb Shine */}
        <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full opacity-40 blur-[1px]"></div>
        
        {/* Icon */}
        <span className={`text-xl leading-none select-none transition-all duration-300 transform ${isDark ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0 absolute'}`}>
          🌙
        </span>
        <span className={`text-xl leading-none select-none transition-all duration-300 transform ${!isDark ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0 absolute'}`}>
          ☀️
        </span>
      </div>
    </button>
  );
}
