'use client';

import { useState, useEffect } from 'react';

const COFFEE_BACKGROUNDS = [
  '/products/arabica-fullwash.jpg',
  '/products/arabica-luwak.jpg',
  '/products/arabica-natural.jpg',
  '/products/arabica-wine.jpg',
  '/products/excelsa.jpg',
  '/products/orange-bourbon.jpg',
  '/products/robusta-classic.jpg',
  '/products/yellow-caturra.jpg'
];

export default function CoffeePageBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % COFFEE_BACKGROUNDS.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none bg-[#F5F2EC] dark:bg-[#0C0A09]"
    >
      {/* 8 Foto Kopi DOA Coffee bergantian dengan opacity 65% */}
      {COFFEE_BACKGROUNDS.map((src, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-65' : 'opacity-0'
            }`}
          >
            <div
              className={`w-full h-full bg-cover bg-center transform transition-transform duration-[5500ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
              style={{ backgroundImage: `url(${src})` }}
            />
          </div>
        );
      })}

      {/* Readability Veil adaptif Dark & Light Mode agar teks & Liquid Glass tetap tajam */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5F2EC]/65 via-[#F5F2EC]/45 to-[#F5F2EC]/70 dark:from-[#0C0A09]/55 dark:via-[#0C0A09]/35 dark:to-[#0C0A09]/70 transition-colors duration-300" />
    </div>
  );
}
