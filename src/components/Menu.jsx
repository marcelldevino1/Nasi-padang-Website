// src/components/Menu.jsx
import React from 'react';
import { useScrollAnimationList } from '../hooks/useScrollAnimationList';

const Menu = () => {
  const ref = useScrollAnimationList('fade-up');

  const menuItems = [
    {
      name: "Rendang",
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      description: "Daging sapi dimasak dengan bumbu rempah khas Minang hingga empuk dan gurih."
    },
    {
      name: "Ayam Gulai",
      image: "https://images.unsplash.com/photo-1567529854338-fc097b962123?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "Ayam dimasak dalam kuah santan kental dengan rasa pedas dan gurih."
    },
    {
      name: "Ayam Goreng",
      image: "https://images.unsplash.com/photo-1652545296821-09a023a9fd08?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "Ayam yang di goreng dengan daging yang lembut dan kulit crispy"
    }
  ];

  return (
    <section
      ref={ref}
      className="py-16 px-6 max-w-6xl mx-auto bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <h2 className="text-3xl font-bold text-center mb-10 text-gold animate-fade-in">
        Menu Unggulan
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="animate-item bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{item.name}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;