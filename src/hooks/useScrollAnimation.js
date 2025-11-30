// src/hooks/useScrollAnimation.js
import { useEffect, useRef } from 'react';

export const useScrollAnimation = (animationType = 'fade-up') => {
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
      // Tambahkan kelas dasar animasi
      ref.current.classList.add('opacity-0');
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [animationType]);

  return ref;
};