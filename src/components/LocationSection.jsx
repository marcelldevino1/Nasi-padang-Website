// src/components/LocationSection.jsx
import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const LocationSection = () => {
  const ref = useScrollAnimation('fade-left'); // ← ubah ke fade-left

  // Jam operasional: Senin–Minggu (0 = Minggu, 1 = Senin, ..., 6 = Sabtu)
  const operatingHours = [
    { day: 'Minggu', open: '09:00', close: '20:00' },
    { day: 'Senin', open: '08:00', close: '21:00' },
    { day: 'Selasa', open: '08:00', close: '21:00' },
    { day: 'Rabu', open: '08:00', close: '21:00' },
    { day: 'Kamis', open: '08:00', close: '21:00' },
    { day: 'Jumat', open: '08:00', close: '22:00' },
    { day: 'Sabtu', open: '09:00', close: '22:00' },
  ];

  // Fungsi cek apakah restoran buka sekarang
  const isOpenNow = () => {
    const now = new Date();
    const currentDayIndex = now.getDay(); // 0 = Minggu
    const currentTime = now.getHours() * 100 + now.getMinutes();

    const today = operatingHours[currentDayIndex];
    const [openHour, openMin] = today.open.split(':').map(Number);
    const [closeHour, closeMin] = today.close.split(':').map(Number);

    const openTime = openHour * 100 + openMin;
    const closeTime = closeHour * 100 + closeMin;

    return currentTime >= openTime && currentTime < closeTime;
  };

  const status = isOpenNow() ? 'Buka' : 'Tutup';
  const statusColor = isOpenNow() ? 'text-green-500' : 'text-red-500';

  // Ganti dengan lokasi restoran kamu (contoh: Padang, Sumatera Barat)
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.295858493787!2d100.35184397501798!3d-0.9472950999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b8c5c9e3d0a5%3A0x4c3f6b8b5e6e6e6e!2sPadang!5e0!3m2!1sen!2sid!4v1717020000000!5m2!1sen!2sid";

  return (
    <section
      ref={ref}
      className="py-16 px-6 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gold">Lokasi & Jam Operasional</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Google Maps */}
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Restoran Nasi Padang"
            ></iframe>
          </div>

          {/* Jam Operasional */}
          <div>
            <div className="mb-6">
              <span className={`text-xl font-bold ${statusColor}`}>
                {status}
              </span>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {isOpenNow()
                  ? 'Kami sedang melayani pelanggan 🍛'
                  : 'Kami akan buka kembali sesuai jadwal'}
              </p>
            </div>

            <div className="space-y-3">
              {operatingHours.map((item, index) => {
                const isToday = new Date().getDay() === index;
                return (
                  <div
                    key={index}
                    className={`flex justify-between py-2 border-b border-gray-200 dark:border-gray-800 ${
                      isToday ? 'bg-amber-50 dark:bg-gray-800 rounded px-2' : ''
                    }`}
                  >
                    <span className={`font-medium ${isToday ? 'text-gold' : 'text-gray-700 dark:text-gray-300'}`}>
                      {item.day}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      {item.open} – {item.close}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
              *Jam operasional dapat berubah sewaktu-waktu.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;