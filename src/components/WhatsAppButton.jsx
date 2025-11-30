// src/components/WhatsAppButton.jsx
import React, { useState, useEffect } from 'react';

const WhatsAppButton = () => {
  // Ganti dengan nomor WhatsApp restoran (format internasional, tanpa +)
  const phoneNumber = '6289517505595'; // contoh: 6281234567890
  const message = 'Halo, saya tertarik untuk memesan Nasi Padang.';

  // Opsi: munculkan tombol setelah scroll (opsional)
  const [show, setShow] = useState(true); // ganti jadi false jika ingin muncul setelah scroll

  useEffect(() => {
    const handleScroll = () => {
      // Hanya jika kamu ingin munculkan setelah scroll 300px
      // setShow(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-110 ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      aria-label="Hubungi kami via WhatsApp"
    >
      <i className="bi bi-whatsapp text-2xl"></i>
    </a>
  );
};

export default WhatsAppButton;