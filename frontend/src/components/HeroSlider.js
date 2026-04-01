import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Find Trusted Local Professionals',
    subtitle: 'Connect with verified artisans and service providers in your area',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200', // African professionals
  },
  {
    id: 2,
    title: 'Browse Verified Artisans',
    subtitle: 'All service providers are vetted for quality and reliability',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200', // Team collaboration
  },
  {
    id: 3,
    title: 'Hire Skilled Workers Securely',
    subtitle: 'Book services with confidence using our secure platform',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200', // Professional service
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
                    {/* 3D Floating Card with Image */}
                    <div className="relative">
                      <div className="absolute -inset-4 rounded-3xl opacity-50 blur-xl"
                           style={{ background: 'linear-gradient(135deg, #DAA520, #1a365d)' }}></div>
                      <div className="relative w-72 h-72 rounded-3xl overflow-hidden shadow-2xl"
                           style={{
                             background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                             padding: '3px',
                           }}>
                        <div className="w-full h-full rounded-[calc(1.5rem-3px)] overflow-hidden"
                             style={{ background: 'linear-gradient(135deg, #1a365d, #0f2847)' }}>
                          <img 
                            src={slide.image} 
                            alt={slide.title}
                            className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
                          />
                          {/* Overlay Icon */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-2xl flex items-center justify-center"
                                 style={{ 
                                   background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.9))',
                                   boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
                                 }}>
                              <span className="text-4xl">{index === 0 ? '🔍' : index === 1 ? '✓' : '🤝'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Floating Elements */}
                      <div className="absolute -top-6 -right-6 w-16 h-16 rounded-xl animate-bounce"
                           style={{ 
                             background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                             animationDuration: '3s'
                           }}>
                        <div className="w-full h-full rounded-xl flex items-center justify-center"
                             style={{ background: 'linear-gradient(135deg, #1a365d, #0f2847)', margin: '2px' }}>
                          <span className="text-2xl">⭐</span>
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
