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
    <div className="bg-yellow-700 flex flex-col items-center justify-center w-full h-screen space-y-6 px-4 py-6 text-white text-center">
      <div className=" flex flex-col items-center">
        <img
          src={images[currentIndex]}
          alt="Adey Restaurant"
          className={`w-72 h-72 md:w-full md:h-96 object-cover rounded-3xl transition-opacity duration-500 ease-in-out ${
            fade ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold font-serif mb-4">Welcome to Adey Restaurant</h1>
        <p className="text-lg leading-relaxed">
          Experience the warmth of Ethiopian hospitality at <span className="font-semibold">Adey Restaurant</span>,
          where tradition meets taste. Named after the beloved <em>Adey Abeba</em> flower, our space is a tribute to
          Ethiopia’s rich culture, vibrant flavors, and communal spirit. Whether you're savoring spicy wot with injera
          or enjoying a peaceful coffee ceremony, every moment here is crafted to feel like home.
        </p>
      </div>
    </div>
  );
}