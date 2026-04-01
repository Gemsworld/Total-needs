import React, { useEffect, useState } from 'react';
import { Users, Briefcase, Star, MapPin } from 'lucide-react';

const stats = [
  { id: 1, label: 'Active Vendors', value: 5000, icon: Briefcase, suffix: '+' },
  { id: 2, label: 'Happy Customers', value: 50000, icon: Users, suffix: '+' },
  { id: 3, label: 'Cities Covered', value: 36, icon: MapPin, suffix: '' },
  { id: 4, label: 'Average Rating', value: 4.8, icon: Star, suffix: '/5' },
];

function Counter({ end, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return (
    <span>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <div 
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a365d 50%, #0f2847 100%)',
      }}
      data-testid="stats-section"
    >
      {/* Futuristic Grid Pattern */}
      <div className="absolute inset-0 opacity-10"
           style={{
             backgroundImage: `
               linear-gradient(rgba(218, 165, 32, 0.2) 1px, transparent 1px),
               linear-gradient(90deg, rgba(218, 165, 32, 0.2) 1px, transparent 1px)
             `,
             backgroundSize: '60px 60px',
           }}>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl"
           style={{ backgroundColor: 'rgba(218, 165, 32, 0.1)' }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-5 py-2 rounded-full mb-6"
               style={{
                 background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                 border: '1px solid rgba(218, 165, 32, 0.3)',
               }}>
            <span className="text-sm font-semibold" style={{ color: '#DAA520' }}>
              Proven Track Record
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Trusted Across Nigeria
          </h2>
          <p className="text-lg md:text-xl text-white/70">
            The numbers speak for themselves
          </p>
        </div>

        {/* Stats Grid with 3D Gold-Bordered Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="relative group futuristic-card"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
                data-testid={`stat-card-${stat.id}`}
              >
                {/* Gold Border Container */}
                <div 
                  className="rounded-3xl p-[3px] transition-all duration-500"
                  style={{
                    background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
                    boxShadow: '0 10px 40px rgba(218, 165, 32, 0.15)',
                  }}
                >
                  {/* Inner Card */}
                  <div 
                    className="rounded-[calc(1.5rem-3px)] p-6 md:p-8 h-full"
                    style={{
                      background: 'linear-gradient(135deg, #0f2847 0%, #1a365d 50%, #0a1628 100%)',
                    }}
                  >
                    {/* Icon with Gold Accent */}
                    <div 
                      className="w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                        border: '1px solid rgba(218, 165, 32, 0.3)',
                      }}
                    >
                      <Icon className="w-7 h-7 md:w-8 md:h-8" style={{ color: '#DAA520' }} strokeWidth={2} />
                    </div>
                    
                    {/* Value */}
                    <div 
                      className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2"
                      style={{ 
                        background: 'linear-gradient(90deg, #DAA520, #FFD700)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      <Counter end={stat.value} suffix={stat.suffix} />
                    </div>
                    
                    {/* Label */}
                    <p className="text-sm md:text-base text-white/70 font-medium">
                      {stat.label}
                    </p>
                  </div>
                </div>

                {/* Floating Accent Dot */}
                <div 
                  className="absolute -top-2 -right-2 w-4 h-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #FFD700, #DAA520)',
                    boxShadow: '0 0 20px rgba(218, 165, 32, 0.6)',
                  }}
                ></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Decorative Line */}
        <div className="mt-16 flex justify-center">
          <div 
            className="h-1 w-32 rounded-full"
            style={{
              background: 'linear-gradient(90deg, transparent, #DAA520, transparent)',
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
