import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Find Trusted Local Professionals',
    subtitle: 'Connect with verified artisans and service providers in your area',
    image: 'https://images.unsplash.com/photo-1659904577828-85836db5a45f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWxzJTIwTmlnZXJpYW4lMjB3b3JrZXJzfGVufDB8fHx8MTc3NTA0MTkxNHww&ixlib=rb-4.1.0&q=85',
  },
  {
    id: 2,
    title: 'Browse Verified Artisans',
    subtitle: 'All service providers are vetted for quality and reliability',
    image: 'https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZW50cmVwcmVuZXVyfGVufDB8fHx8MTc3NTA0MTkzMHww&ixlib=rb-4.1.0&q=85',
  },
  {
    id: 3,
    title: 'Hire Skilled Workers Securely',
    subtitle: 'Book services with confidence using our secure platform',
    image: 'https://images.pexels.com/photos/8837516/pexels-photo-8837516.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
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
        {/* Inner container with blue abstract background */}
        <div className="relative h-[400px] md:h-[500px] rounded-[calc(2rem-4px)] overflow-hidden">
          {/* Blue Abstract Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1773983113805-ac6216147740?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHxkYXJrJTIwYmx1ZSUyMGZ1dHVyaXN0aWMlMjB0ZWNobm9sb2d5JTIwYWJzdHJhY3QlMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3NTA0Mjg1M3ww&ixlib=rb-4.1.0&q=85)',
            }}
          ></div>
          {/* Light overlay to blend but keep background visible */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(10, 22, 40, 0.5) 0%, rgba(26, 54, 93, 0.4) 50%, rgba(15, 40, 71, 0.5) 100%)',
            }}
          ></div>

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

                  {/* Professional Image Area */}
                  <div className={`hidden lg:flex justify-center items-center transition-all duration-1000 delay-500 ${
                    index === currentSlide ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
                  }`}>
                    {/* Image Container with Gold Border */}
                    <div className="relative">
                      {/* Glow Effect */}
                      <div className="absolute -inset-4 rounded-3xl opacity-40 blur-xl"
                           style={{ 
                             background: 'linear-gradient(135deg, #DAA520, #1a365d)',
                           }}></div>
                      
                      {/* Gold Border Frame */}
                      <div 
                        className="relative w-72 h-80 rounded-3xl p-[3px]"
                        style={{
                          background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
                          boxShadow: '0 20px 50px rgba(218, 165, 32, 0.3)',
                        }}
                      >
                        <div className="w-full h-full rounded-[calc(1.5rem-3px)] overflow-hidden">
                          <img 
                            src={slide.image} 
                            alt={slide.title}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      </div>

                      {/* Floating Gold Accent Elements */}
                      <div className="absolute -top-3 -right-3 w-12 h-12 rounded-xl"
                           style={{ 
                             background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                             boxShadow: '0 8px 24px rgba(218, 165, 32, 0.4)',
                             animation: 'float 3s ease-in-out infinite',
                           }}>
                        <div className="w-full h-full rounded-xl flex items-center justify-center m-[2px]"
                             style={{ 
                               background: 'linear-gradient(135deg, #1a365d, #0f2847)',
                               width: 'calc(100% - 4px)',
                               height: 'calc(100% - 4px)',
                             }}>
                          <span className="text-lg" style={{ color: '#DAA520' }}>✓</span>
                        </div>
                      </div>
                      
                      <div className="absolute -bottom-2 -left-4 w-10 h-10 rounded-lg"
                           style={{ 
                             background: 'linear-gradient(145deg, #FFD700, #DAA520)',
                             boxShadow: '0 6px 20px rgba(218, 165, 32, 0.3)',
                             animation: 'float 4s ease-in-out infinite reverse',
                           }}>
                        <div className="w-full h-full rounded-lg flex items-center justify-center m-[2px]"
                             style={{ 
                               background: 'linear-gradient(135deg, #0f2847, #1a365d)',
                               width: 'calc(100% - 4px)',
                               height: 'calc(100% - 4px)',
                             }}>
                          <span className="text-sm" style={{ color: '#FFD700' }}>★</span>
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
