import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from './ui/button';

const testimonials = [
  {
    id: 1,
    name: 'Chidi Okafor',
    role: 'Plumber',
    business: 'Okafor Plumbing Services',
    image: 'https://images.unsplash.com/photo-1769636930047-4478f12cf430?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZW50cmVwcmVuZXVyfGVufDB8fHx8MTc3NTA0MTkzMHww&ixlib=rb-4.1.0&q=85',
    rating: 5,
    text: 'Since joining Total Needs, my business has grown by 300%! I now get daily inquiries from customers across Lagos. The platform is easy to use and the support team is fantastic.',
    revenue: '+300% clients'
  },
  {
    id: 2,
    name: 'Amina Bello',
    role: 'Makeup Artist',
    business: 'Glam by Amina',
    image: 'https://images.unsplash.com/photo-1769636930016-5d9f0ca653aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwzfHxCbGFjayUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZW50cmVwcmVuZXVyfGVufDB8fHx8MTc3NTA0MTkzMHww&ixlib=rb-4.1.0&q=85',
    rating: 5,
    text: 'Total Needs changed my business! I went from struggling to find clients to being fully booked months in advance. The reviews and ratings system helped build trust with new customers.',
    revenue: 'Fully booked'
  },
  {
    id: 3,
    name: 'Emeka Nwankwo',
    role: 'Web Developer',
    business: 'DevPro Solutions',
    image: 'https://images.unsplash.com/photo-1732154478254-f94aebec9501?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwyfHxCbGFjayUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0JTIwZW50cmVwcmVuZXVyfGVufDB8fHx8MTc3NTA0MTkzMHww&ixlib=rb-4.1.0&q=85',
    rating: 5,
    text: 'As a web developer, I was skeptical about online directories. But Total Needs delivered! I got 5 high-value clients in my first month. The quality of leads is exceptional.',
    revenue: '₦2M+ earned'
  },
  {
    id: 4,
    name: 'Fatima Abdullahi',
    role: 'Event Planner',
    business: 'Elegant Events',
    image: 'https://images.pexels.com/photos/8837516/pexels-photo-8837516.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    rating: 5,
    text: 'The best decision for my business! Total Needs connects me with serious clients who are ready to book. The messaging feature makes communication seamless.',
    revenue: '50+ events booked'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <div 
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #1a365d 0%, #0a1628 50%, #0f2847 100%)',
      }}
      data-testid="testimonials-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5"
           style={{
             backgroundImage: `
               linear-gradient(rgba(218, 165, 32, 0.3) 1px, transparent 1px),
               linear-gradient(90deg, rgba(218, 165, 32, 0.3) 1px, transparent 1px)
             `,
             backgroundSize: '60px 60px',
           }}>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl"
           style={{ background: 'radial-gradient(circle, #DAA520 0%, transparent 70%)' }}></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full opacity-10 blur-3xl"
           style={{ background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)' }}></div>
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-5 py-2 rounded-full mb-6"
               style={{
                 background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                 border: '1px solid rgba(218, 165, 32, 0.3)',
               }}>
            <span className="text-sm font-semibold" style={{ color: '#DAA520' }}>
              Success Stories
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Loved by Vendors Across Nigeria
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Join thousands of successful vendors growing their businesses on Total Needs
          </p>
        </div>

        {/* Testimonial Card with 3D Gold Border */}
        <div className="relative">
          <div 
            className="rounded-3xl p-[3px]"
            style={{
              background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
              boxShadow: '0 20px 60px rgba(218, 165, 32, 0.2)',
            }}
          >
            <div 
              className="rounded-[calc(1.5rem-3px)] p-8 md:p-12"
              style={{
                background: 'linear-gradient(135deg, #0f2847 0%, #1a365d 50%, #0a1628 100%)',
              }}
            >
              {/* Quote Icon */}
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                  border: '1px solid rgba(218, 165, 32, 0.3)',
                }}
              >
                <Quote className="w-6 h-6" style={{ color: '#DAA520' }} />
              </div>
              
              {/* Profile Section */}
              <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                {/* Avatar with Gold Ring */}
                <div className="relative">
                  <div 
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full p-[3px]"
                    style={{
                      background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                    }}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={current.image}
                        alt={current.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  {/* Revenue Badge */}
                  <div 
                    className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                      color: '#0a1628',
                      boxShadow: '0 4px 16px rgba(218, 165, 32, 0.4)',
                    }}
                  >
                    {current.revenue}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left">
                  {/* Stars */}
                  <div className="flex items-center justify-center md:justify-start mb-2 gap-1">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p 
                    className="text-xl md:text-2xl font-heading font-semibold mb-1"
                    style={{ 
                      background: 'linear-gradient(90deg, #FFD700, #DAA520)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {current.name}
                  </p>
                  <p className="text-sm text-white/50 mb-1">{current.role}</p>
                  <p className="text-sm font-medium" style={{ color: '#DAA520' }}>{current.business}</p>
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 italic">
                "{current.text}"
              </p>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                {/* Dots */}
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className="h-2 rounded-full transition-all duration-300"
                      style={{
                        width: index === currentIndex ? '2rem' : '0.5rem',
                        background: index === currentIndex 
                          ? 'linear-gradient(90deg, #DAA520, #FFD700)' 
                          : 'rgba(255, 255, 255, 0.2)',
                      }}
                      data-testid={`testimonial-dot-${index}`}
                    />
                  ))}
                </div>

                {/* Arrows */}
                <div className="flex space-x-2">
                  <Button
                    onClick={prev}
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-2 transition-all hover:scale-105"
                    style={{
                      borderColor: 'rgba(218, 165, 32, 0.3)',
                      background: 'rgba(218, 165, 32, 0.1)',
                      color: '#DAA520',
                    }}
                    data-testid="testimonial-prev"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={next}
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-2 transition-all hover:scale-105"
                    style={{
                      borderColor: 'rgba(218, 165, 32, 0.3)',
                      background: 'rgba(218, 165, 32, 0.1)',
                      color: '#DAA520',
                    }}
                    data-testid="testimonial-next"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
