import React, { useEffect, useState } from 'react';
import { Users, UserCircle, SearchCode, Ship, Calendar } from 'lucide-react';
import { getPageContent, defaultContent } from '@/pages/api';

const ICONS: Record<string, JSX.Element> = {
  Users: <Users className="w-5 h-5" />,
  UserCircle: <UserCircle className="w-5 h-5" />,
  SearchCode: <SearchCode className="w-5 h-5" />,
  Ship: <Ship className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
};

const Hero = () => {
  const [content, setContent] = useState(defaultContent.home.hero);
  const [active, setActive] = useState(0);

  useEffect(() => {
    getPageContent('home').then((c) => setContent(c.hero));
  }, []);

  const slides = content.slides;

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const activeSlide = slides[active % slides.length];

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Slider */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            active === index ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45 z-[1]" />

      {/* CONTENT – LEFT CORNER, VERTICALLY CENTERED */}
      <div className="absolute top-1/2 left-6 md:left-16 -translate-y-1/2 z-[3] max-w-md text-left">
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
          {activeSlide.title}
        </h2>
        <p className="mt-3 text-white/85 text-sm sm:text-base md:text-lg">
          {activeSlide.desc}
        </p>
      </div>

      {/* BOTTOM BUTTONS – SLIGHTLY UP */}
      <div className="absolute bottom-20 left-0 right-0 z-[5] px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {content.portalLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target={link.external ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                <button className="w-full h-14 flex flex-col items-center justify-center gap-1 bg-white/95 hover:bg-white rounded-lg shadow hover:shadow-md transition">
                  {ICONS[link.icon]}
                  <span className="font-bold text-xs sm:text-sm">
                    {link.title}
                  </span>
                </button>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
