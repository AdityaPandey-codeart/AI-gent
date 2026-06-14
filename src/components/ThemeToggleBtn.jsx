import React, { useEffect } from 'react';
import assets from '../assets/assets';

const ThemeToggleBtn = ({ theme, setTheme }) => {

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(theme || (prefersDark ? 'dark' : 'light'));
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      setTheme(storedTheme);
    }
  },[])
  // Sync theme with document class and localStorage
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggle = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button onClick={toggle} className="p-1">
      <img
        src={theme === 'dark' ? assets.sun_icon : assets.moon_icon}
        className="w-8 h-8 rounded-full border border-gray-500"
        alt={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      />
    </button>
  );
};

export default ThemeToggleBtn;
