// src/components/Navbar.jsx
import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Beranda', href: '#hero', icon: 'bi-house-door' },
    { name: 'Menu', href: '#menu', icon: 'bi-grid' },
    { name: 'Lokasi', href: '#lokasi', icon: 'bi-geo-alt' },
    { name: 'Reservasi', href: '#booking', icon: 'bi-calendar-check' },
    { name: 'Testimoni', href: '#testimoni', icon: 'bi-chat-quote' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md py-3 px-4 md:px-6 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-amber-400 bg-clip-text text-transparent">
          Nasi Padang
        </div>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="group flex items-center gap-2 font-medium text-gray-700 hover:text-yellow-600 dark:text-gray-300 dark:hover:text-yellow-600 transition-all duration-300">
              <i className={`bi ${item.icon} text-lg group-hover:scale-110 transition-transform`}></i>
              <span>{item.name}</span>
            </a>
          ))}
          <button onClick={toggleDarkMode} className="p-2.5 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-yellow-600 hover:bg-yellow-600 hover:text-white transition-all duration-300">
            <i className={`bi ${darkMode ? 'bi-sun-fill' : 'bi-moon-stars-fill'} text-lg`}></i>
          </button>
        </div>

        <button className="md:hidden p-2 rounded-md" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className="bi bi-list text-2xl"></i>
        </button>
      </div>
      )}
    </nav>
  );
};

export default Navbar;