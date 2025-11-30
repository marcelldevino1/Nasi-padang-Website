// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 text-center text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-900 transition-colors duration-300 text-sm">
      © {new Date().getFullYear()} Nasi Padang Modern. All rights reserved.
    </footer>
  );
};

export default Footer;