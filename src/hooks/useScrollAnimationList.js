// src/hooks/useScrollAnimationList.js
import { useEffect, useRef } from 'react';

export const useScrollAnimationList = (animationType = 'fade-up') => {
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