import React, { useState, useEffect } from 'react';
import { Circle, CircleDot } from 'lucide-react';
import slide01 from '@/assets/slide/01.jpg';
import slide02 from '@/assets/slide/02.jpg';
import slide03 from '@/assets/slide/03.jpg';

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const heroImages = [
    {
      src: slide01,
      alt: "Interior design slide 1"
    },
    {
      src: slide02,
      alt: "Interior design slide 2"
    },
    {
      src: slide03,
      alt: "Interior design slide 3"
    }
  ];

  useEffect(() => {
    const preloadImages = async () => {
      const imagePromises = heroImages.map((image) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = image.src;
          img.onload = resolve;
          img.onerror = reject;
        });
      });

      try {
        await Promise.all(imagePromises);
      } catch (error) {
        console.error('Error preloading images:', error);
      }
    };

    preloadImages();
  }, []);

  // Auto slide - ค่อยๆ เปลี่ยนเอง ช้ามาก
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 25000); // 25 วินาที - ช้ามาก

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <img
          src={heroImages[currentIndex].src}
          alt={heroImages[currentIndex].alt}
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {heroImages.map((_, index) => (
          <div key={index}>
            {currentIndex === index 
              ? <CircleDot size={14} className="text-white" /> 
              : <Circle size={14} className="text-white/60" />
            }
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;