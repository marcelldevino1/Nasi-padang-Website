// src/components/Hero.jsx
import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Hero = () => {
  const ref = useScrollAnimation('fade-up'); // animasi slide up

  return (
    <header
      ref={ref}
      className="py-28 px-6 text-center bg-gradient-to-br from-amber-50 to-white dark:from-gray-800 dark:to-gray-900 relative overflow-hidden">
        {/* Parallax background element */}
  <div className="parallax-bg absolute inset-0 -z-10"></div>
      <h1 className="text-5xl md:text-6xl font-bold text-gold mb-4">Nasi Padang Modern</h1>
      <p className="text-lg max-w-2xl mx-auto text-gray-700 dark:text-gray-300">
        Rasa autentik, tampilan premium. Nikmati kuliner Minang dengan sentuhan kekinian.
      </p>
    </header>
  );
};

export default Hero;  