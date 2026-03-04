import React, { useEffect, useState } from 'react';
import { Users, Briefcase, Star, MapPin } from 'lucide-react';

const stats = [
  { id: 1, label: 'Active Vendors', value: 5000, icon: Briefcase, suffix: '+', color: 'from-blue-500 to-blue-600' },
  { id: 2, label: 'Happy Customers', value: 50000, icon: Users, suffix: '+', color: 'from-green-500 to-emerald-600' },
  { id: 3, label: 'Cities Covered', value: 36, icon: MapPin, suffix: '', color: 'from-purple-500 to-indigo-600' },
  { id: 4, label: 'Average Rating', value: 4.8, icon: Star, suffix: '/5', color: 'from-yellow-500 to-orange-500' },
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
    <div className="relative bg-gradient-to-br from-primary via-blue-700 to-blue-900 py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.08),transparent_50%)]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Trusted Across Nigeria
          </h2>
          <p className="text-lg md:text-xl text-white/90">
            The numbers speak for themselves
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="relative group"
              >
                <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                  <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-7 h-7 md:w-8 md:h-8 text-white" strokeWidth={2} />
                  </div>
                  
                  <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </div>
                  
                  <p className="text-sm md:text-base text-white/80 font-medium">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}