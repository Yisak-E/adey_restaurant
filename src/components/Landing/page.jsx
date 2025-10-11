'use client';
import { useState, useEffect } from 'react';

const images = [
  '/images/l-landing.png',
  '/images/landingImage.png',
  '/images/r_landing.png',
];

export default function Landing() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // start fade-out
      setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % images.length);
        setFade(true); // fade-in new image
      }, 500); // match transition duration
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-yellow-700 flex flex-col md:flex-row items-center justify-around w-full h-screen space-y-4 md:space-y-0 md:space-x-3 px-4 py-6">
      <div className="flex flex-col items-center">
        <img
          src={images[currentIndex]}
          alt="aday restaurant"
          className={`w-72 h-72 md:w-full md:h-150 object-cover rounded-3xl transition-opacity duration-500 ease-in-out ${
            fade ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}