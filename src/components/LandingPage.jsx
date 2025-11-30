import React, { useState, useEffect, useRef } from 'react';

const ThemeContext = React.createContext();

const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem('darkMode', !darkMode);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <div className={darkMode ? 'dark' : ''}>{children}</div>
    </ThemeContext.Provider>
  );
};

const useTheme = () => React.useContext(ThemeContext);

const useScrollAnimation = (animationType = 'fade-up') => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(`animate-${animationType}`);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      ref.current.classList.add('opacity-0');
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [animationType]);

  return ref;
};

const useScrollAnimationList = (animationType = 'fade-up') => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const items = entry.target.querySelectorAll('.animate-item');
          items.forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.15}s`;
            item.classList.add(`animate-${animationType}`);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      const items = ref.current.querySelectorAll('.animate-item');
      items.forEach(item => item.classList.add('opacity-0'));
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [animationType]);

  return ref;
};


const LandingPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const menuItems = [
    { id: 1, name: "Rendang", category: "rendang", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80", price: "35.000", description: "Daging sapi dimasak dengan bumbu rempah khas Minang hingga empuk dan gurih." },
    { id: 2, name: "Gulai Ayam", category: "gulai", image: "https://images.unsplash.com/photo-1589003077984-894e13323e97?w=800&q=80", price: "28.000", description: "Ayam dimasak dalam kuah santan kental dengan rasa pedas dan gurih." },
    { id: 3, name: "Dendeng Balado", category: "dendeng", image: "https://images.unsplash.com/photo-1589003077984-894e13323e97?w=800&q=80", price: "32.000", description: "Daging sapi tipis digoreng kering lalu ditumis dengan sambal balado pedas." },
    { id: 4, name: "Sayur Labu Siam", category: "sayur", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80", price: "15.000", description: "Sayur labu siam segar dimasak dengan santan dan bumbu khas." },
  ];

  const categories = [
    { id: 'all', name: 'Semua' },
    { id: 'rendang', name: 'Rendang' },
    { id: 'gulai', name: 'Gulai' },
    { id: 'dendeng', name: 'Dendeng' },
    { id: 'sayur', name: 'Sayur' },
  ];

  const filteredItems = activeCategory === 'all' ? menuItems : menuItems.filter(item => item.category === activeCategory);

  const operatingHours = [
    { day: 'Minggu', open: '09:00', close: '20:00' },
    { day: 'Senin', open: '08:00', close: '21:00' },
    { day: 'Selasa', open: '08:00', close: '21:00' },
    { day: 'Rabu', open: '08:00', close: '21:00' },
    { day: 'Kamis', open: '08:00', close: '21:00' },
    { day: 'Jumat', open: '08:00', close: '22:00' },
    { day: 'Sabtu', open: '09:00', close: '22:00' },
  ];

  const isOpenNow = () => {
    const now = new Date();
    const currentDayIndex = now.getDay();
    const currentTime = now.getHours() * 100 + now.getMinutes();
    const today = operatingHours[currentDayIndex];
    const [openHour, openMin] = today.open.split(':').map(Number);
    const [closeHour, closeMin] = today.close.split(':').map(Number);
    const openTime = openHour * 100 + openMin;
    const closeTime = closeHour * 100 + closeMin;
    return currentTime >= openTime && currentTime < closeTime;
  };

  const heroRef = useScrollAnimation('fade-up');
  const deliveryRef = useScrollAnimation('fade-left');
  const menuRef = useScrollAnimationList('fade-up');
  const locationRef = useScrollAnimation('fade-right');
  const bookingRef = useScrollAnimation('fade-left');
  const testimonialRef = useScrollAnimation('fade-up');

  return (
    <div className="dark:bg-gray-900 dark:text-white">
      <style>{`
        @keyframes fade-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-left { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fade-right { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
        .animate-fade-up { animation: fade-up 0.8s ease-out forwards; }
        .animate-fade-left { animation: fade-left 0.8s ease-out forwards; }
        .animate-fade-right { animation: fade-right 0.8s ease-out forwards; }
      `}</style>

      <section id="hero" ref={heroRef} className="py-20 px-6 bg-gradient-to-br from-amber-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-gold">Nasi Padang</h1>
            <p className="text-lg text-gray-700 dark:text-gray-300">Rasa autentik, tampilan premium. Nikmati kuliner Minang dengan sentuhan kekinian.</p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-yellow-600 text-white rounded-full hover:bg-yellow-700 transition">Pesan Sekarang</button>
              <button className="px-6 py-3 border border-yellow-600 text-yellow-600 rounded-full hover:bg-yellow-600 hover:text-white transition">Lihat Menu</button>
            </div>
          </div>
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80" alt="Nasi Padang" className="rounded-xl shadow-lg w-full" />
          </div>
        </div>
      </section>

      <section id="delivery" ref={deliveryRef} className="py-16 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-yellow-600">Layanan Pengiriman Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'bi-clock', title: 'Jam Pengiriman', desc: '09:00 – 22:00' },
              { icon: 'bi-truck', title: 'Gratis Ongkir', desc: 'Untuk pesanan di atas Rp 50.000' },
              { icon: 'bi-stopwatch', title: 'Waktu Pengiriman', desc: '30–60 menit' }
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-amber-50 to-white dark:from-gray-800 dark:to-gray-800 p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700">
                <div className="w-16 h-16 mx-auto mb-4 bg-yellow-600/10 rounded-full flex items-center justify-center">
                  <i className={`bi ${item.icon} text-3xl text-yellow-600`}></i>
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" ref={menuRef} className="py-16 px-6 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center text-yellow-600">Menu Spesial Kami</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-10">Pilihan terbaik cita rasa Minangkabau yang autentik</p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${activeCategory === cat.id ? 'bg-yellow-600 text-white shadow-lg scale-105' : 'bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600'}`}>
                {cat.name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, i) => (
              <div key={i} className="animate-item bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-gray-100 dark:border-gray-700">
                <div className="relative overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-full shadow-md">
                    <span className="text-yellow-600 font-bold text-sm">Rp {item.price}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{item.description}</p>
                  <button className="w-full py-3 bg-gradient-to-r from-yellow-600 to-amber-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all font-semibold shadow-md flex items-center justify-center gap-2">
                    <i className="bi bi-cart-plus text-lg"></i>
                    <span>Tambah ke Keranjang</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="lokasi" ref={locationRef} className="py-16 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center text-yellow-600">Lokasi & Jam Operasional</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12">Kunjungi kami dan nikmati pengalaman kuliner terbaik</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.295858493787!2d100.35184397501798!3d-0.9472950999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b8c5c9e3d0a5%3A0x4c3f6b8b5e6e6e6e!2sPadang!5e0!3m2!1sen!2sid!4v1717020000000!5m2!1sen!2sid" width="100%" height="400" style={{ border: 0 }} loading="lazy" title="Lokasi"></iframe>
            </div>
            <div>
              <div className="mb-8 p-6 bg-gradient-to-br from-amber-50 to-white dark:from-gray-800 dark:to-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-3 h-3 rounded-full ${isOpenNow() ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
                  <span className={`text-xl font-bold ${isOpenNow() ? 'text-green-600' : 'text-red-600'}`}>{isOpenNow() ? 'Sedang Buka' : 'Sedang Tutup'}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 ml-6">{isOpenNow() ? 'Kami siap melayani Anda dengan sepenuh hati' : 'Kami akan buka kembali sesuai jadwal'}</p>
              </div>
              <div className="space-y-2">
                {operatingHours.map((item, i) => {
                  const isToday = new Date().getDay() === i;
                  return (
                    <div key={i} className={`flex justify-between py-3 px-4 rounded-lg transition-all ${isToday ? 'bg-gradient-to-r from-yellow-600/20 to-amber-100 dark:from-yellow-600/10 dark:to-gray-800 border-l-4 border-yellow-600 shadow-md' : 'hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                      <span className={`font-semibold ${isToday ? 'text-yellow-600' : ''}`}>{item.day}</span>
                      <span className="font-medium">{item.open} – {item.close}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="booking" ref={bookingRef} className="py-16 px-6 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center text-yellow-600">Reservasi Meja</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12">Booking sekarang untuk pengalaman bersantap yang tak terlupakan</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5 bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <i className="bi bi-person absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input type="text" placeholder="Nama Lengkap" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-600" />
                </div>
                <div className="relative">
                  <i className="bi bi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input type="email" placeholder="Email" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-600" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <i className="bi bi-calendar-date absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input type="date" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-600" />
                </div>
                <div className="relative">
                  <i className="bi bi-clock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input type="time" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-600" />
                </div>
                <div className="relative">
                  <i className="bi bi-people absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <select className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-600">
                    <option>Jumlah Tamu</option>
                    <option>1 Orang</option>
                    <option>2 Orang</option>
                    <option>3 Orang</option>
                    <option>4+ Orang</option>
                  </select>
                </div>
              </div>
              <button className="w-full py-4 bg-gradient-to-r from-yellow-600 to-amber-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 font-semibold shadow-lg flex items-center justify-center gap-2">
                <i className="bi bi-calendar-check text-lg"></i>
                <span>Reservasi Sekarang</span>
              </button>
            </div>
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80" alt="Restaurant" className="rounded-2xl shadow-2xl" />
          </div>
        </div>
      </section>

      <section id="testimoni" ref={testimonialRef} className="py-16 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center text-yellow-600">Testimoni Pelanggan</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12">Apa kata mereka tentang kami</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Budi Santoso', text: 'Rendangnya benar-benar autentik! Rasanya persis seperti yang saya makan di Padang. Pelayanannya sangat ramah.' },
              { name: 'Siti Rahmawati', text: 'Tempat favorit untuk makan siang! Gulai ayamnya sangat lezat dengan bumbu yang pas. Harga terjangkau untuk kualitas premium.' },
              { name: 'Ahmad Hidayat', text: 'Suasana restorannya nyaman dan bersih. Menu yang ditawarkan sangat beragam. Pasti akan kembali lagi!' }
            ].map((t, i) => (
              <div key={i} className="bg-gradient-to-br from-amber-50 to-white dark:from-gray-800 dark:to-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700">
                <div className="flex items-center mb-4">
                  <img src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${(i + 1) * 10}.jpg`} alt={t.name} className="w-14 h-14 rounded-full mr-4 border-2 border-yellow-600" />
                  <div>
                    <h3 className="font-bold">{t.name}</h3>
                    <div className="flex gap-1 text-yellow-600">
                      {[...Array(5)].map((_, j) => <i key={j} className="bi bi-star-fill text-sm"></i>)}
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <i className="bi bi-quote absolute -top-2 -left-1 text-4xl text-yellow-600/20"></i>
                  <p className="text-gray-600 dark:text-gray-400 pl-6 italic">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-amber-400 bg-clip-text text-transparent mb-3">Nasi Padang Modern</h3>
              <p className="text-gray-400 mb-4">Menghadirkan cita rasa autentik Minangkabau dengan sentuhan kekinian untuk pengalaman kuliner yang tak terlupakan.</p>
              <div className="flex gap-3">
                {['facebook', 'instagram', 'whatsapp'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 bg-gray-800 hover:bg-yellow-600 rounded-full flex items-center justify-center transition-all">
                    <i className={`bi bi-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-yellow-600">Menu</h4>
              <ul className="space-y-2 text-gray-400">
                {['Rendang', 'Gulai', 'Dendeng', 'Sayur'].map(m => (
                  <li key={m}><a href="#menu" className="hover:text-yellow-600 transition-colors">{m}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-yellow-600">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2"><i className="bi bi-geo-alt text-yellow-600 mt-1"></i><span>Jl. Padang Raya No. 123</span></li>
                <li className="flex items-center gap-2"><i className="bi bi-telephone text-yellow-600"></i><span>+62 812-3456-7890</span></li>
                <li className="flex items-center gap-2"><i className="bi bi-envelope text-yellow-600"></i><span>info@nasipadang.id</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 text-center">
            <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Nasi Padang Modern. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
      <LandingPage />
    </ThemeProvider>
  );
}