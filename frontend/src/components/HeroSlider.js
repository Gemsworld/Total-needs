import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Find Trusted Local Professionals',
    subtitle: 'Connect with verified artisans and service providers in your area',
    image: 'https://static.prod-images.emergentagent.com/jobs/c50e3df4-a6ad-4e82-95d9-0b39b82b1a78/images/033cd5c1f9f135545fae5ed4a29b85b2ea3e45671ffafddebe1b23266bd70891.png',
    is3D: true,
  },
  {
    id: 2,
    title: 'Browse Verified Artisans',
    subtitle: 'All service providers are vetted for quality and reliability',
    image: 'https://static.prod-images.emergentagent.com/jobs/c50e3df4-a6ad-4e82-95d9-0b39b82b1a78/images/c664cb7635ac98f55f9287144c7f168a945482eff1efd0a42d08d2bac7779ab8.png',
    is3D: true,
  },
  {
    id: 3,
    title: 'Hire Skilled Workers Securely',
    subtitle: 'Book services with confidence using our secure platform',
    image: 'https://static.prod-images.emergentagent.com/jobs/c50e3df4-a6ad-4e82-95d9-0b39b82b1a78/images/6add0fa5c5dfed1dd49c0574a9b590e91186c2fd76ccaa99e281f15c59b6e5dc.png',
    is3D: true,
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div 
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid="hero-slider"
    >
      {/* 3D Gold Bordered Container */}
      <div className="relative rounded-[2rem] overflow-hidden shadow-2xl"
           style={{
             background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
             padding: '4px',
           }}>
        <div className="relative h-[400px] md:h-[500px] rounded-[calc(2rem-4px)] overflow-hidden"
             style={{
               background: 'linear-gradient(135deg, #0a1628 0%, #1a365d 50%, #0f2847 100%)',
             }}>
          
          {/* Futuristic Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-20"
               style={{
                 backgroundImage: `
                   linear-gradient(rgba(218, 165, 32, 0.1) 1px, transparent 1px),
                   linear-gradient(90deg, rgba(218, 165, 32, 0.1) 1px, transparent 1px)
                 `,
                 backgroundSize: '50px 50px',
               }}>
          </div>

          {/* Glowing Orbs */}
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"
               style={{ backgroundColor: 'rgba(218, 165, 32, 0.1)' }}></div>

          {/* Slides */}
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                index === currentSlide 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-105'
              }`}
            >
              {/* Content */}
              <div className="relative h-full flex items-center px-8 md:px-16 lg:px-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
                  {/* Text Content */}
                  <div className={`transition-all duration-1000 delay-300 ${
                    index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}>
                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2 rounded-full mb-6"
                         style={{
                           background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                           border: '1px solid rgba(218, 165, 32, 0.3)',
                         }}>
                      <span className="text-sm font-semibold" style={{ color: '#DAA520' }}>
                        {index === 0 ? 'Trusted Platform' : index === 1 ? 'Verified Vendors' : 'Secure Hiring'}
                      </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                      {slide.title}
                    </h2>
                    
                    <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
                      {slide.subtitle}
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-8 w-48">
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-[5000ms] ease-linear"
                          style={{
                            background: 'linear-gradient(90deg, #DAA520, #FFD700)',
                            width: index === currentSlide && isAutoPlaying && !isHovered ? '100%' : '0%',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* 3D Character/Image Area */}
                  <div className={`hidden lg:flex justify-center items-center transition-all duration-1000 delay-500 ${
                    index === currentSlide ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
                  }`}>
                    {/* 3D Floating Card with Character */}
                    <div className="relative">
                      {/* Animated Glow Ring */}
                      <div className="absolute -inset-8 rounded-full opacity-30 animate-pulse"
                           style={{ 
                             background: 'radial-gradient(circle, rgba(218, 165, 32, 0.4) 0%, transparent 70%)',
                           }}></div>
                      
                      {/* Main 3D Character Container */}
                      <div className="relative w-80 h-80">
                        {/* Gold ring border effect */}
                        <div className="absolute inset-0 rounded-full"
                             style={{
                               background: 'conic-gradient(from 0deg, #DAA520, #FFD700, #B8860B, #DAA520)',
                               padding: '4px',
                               animation: 'spin 8s linear infinite',
                             }}>
                          <div className="w-full h-full rounded-full"
                               style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a365d 100%)' }}></div>
                        </div>
                        
                        {/* 3D Character Image */}
                        <div className="absolute inset-4 flex items-center justify-center">
                          <img 
                            src={slide.image} 
                            alt={slide.title}
                            className="w-full h-full object-contain drop-shadow-2xl"
                            style={{
                              filter: 'drop-shadow(0 20px 40px rgba(218, 165, 32, 0.3))',
                            }}
                          />
                        </div>
                      </div>

                      {/* Floating Gold Accent Elements */}
                      <div className="absolute -top-4 -right-4 w-14 h-14 rounded-xl"
                           style={{ 
                             background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                             boxShadow: '0 8px 32px rgba(218, 165, 32, 0.4)',
                             animation: 'float 3s ease-in-out infinite',
                           }}>
                        <div className="w-full h-full rounded-xl flex items-center justify-center m-[2px]"
                             style={{ 
                               background: 'linear-gradient(135deg, #1a365d, #0f2847)',
                               width: 'calc(100% - 4px)',
                               height: 'calc(100% - 4px)',
                             }}>
                          <span className="text-xl" style={{ color: '#DAA520' }}>✓</span>
                        </div>
                      </div>
                      
                      <div className="absolute -bottom-2 -left-6 w-12 h-12 rounded-lg"
                           style={{ 
                             background: 'linear-gradient(145deg, #FFD700, #DAA520)',
                             boxShadow: '0 8px 32px rgba(218, 165, 32, 0.3)',
                             animation: 'float 4s ease-in-out infinite reverse',
                           }}>
                        <div className="w-full h-full rounded-lg flex items-center justify-center m-[2px]"
                             style={{ 
                               background: 'linear-gradient(135deg, #0f2847, #1a365d)',
                               width: 'calc(100% - 4px)',
                               height: 'calc(100% - 4px)',
                             }}>
                          <span className="text-lg" style={{ color: '#FFD700' }}>★</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Navigation */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-6">
            {/* Slide Indicators */}
            <div className="flex space-x-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-500 rounded-full ${
                    index === currentSlide 
                      ? 'w-10 h-3' 
                      : 'w-3 h-3 hover:w-5'
                  }`}
                  style={{
                    background: index === currentSlide 
                      ? 'linear-gradient(90deg, #DAA520, #FFD700)' 
                      : 'rgba(255,255,255,0.3)',
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Play/Pause Button */}
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                border: '1px solid rgba(218, 165, 32, 0.3)',
              }}
            >
              {isAutoPlaying ? (
                <Pause className="w-4 h-4" style={{ color: '#DAA520' }} />
              ) : (
                <Play className="w-4 h-4" style={{ color: '#DAA520' }} />
              )}
            </button>
          </div>

          {/* Side Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
              border: '1px solid rgba(218, 165, 32, 0.3)',
              backdropFilter: 'blur(10px)',
            }}
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" style={{ color: '#DAA520' }} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
              border: '1px solid rgba(218, 165, 32, 0.3)',
              backdropFilter: 'blur(10px)',
            }}
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" style={{ color: '#DAA520' }} />
          </button>
        </div>
      </div>
    </div>
  );
}
