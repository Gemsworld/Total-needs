import React from 'react';
import { Button } from './ui/button';
import { Search, Briefcase, ArrowRight, Sparkles } from 'lucide-react';

export default function GetStartedSection() {
  const handleFindService = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBecomeVendor = () => {
    const redirectUrl = window.location.origin + '/dashboard';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div 
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f2847 0%, #0a1628 50%, #1a365d 100%)',
      }}
      data-testid="get-started-section"
    >
      {/* Futuristic Background Elements */}
      <div className="absolute inset-0 opacity-10"
           style={{
             backgroundImage: `
               radial-gradient(circle at 20% 30%, rgba(218, 165, 32, 0.3) 0%, transparent 40%),
               radial-gradient(circle at 80% 70%, rgba(218, 165, 32, 0.2) 0%, transparent 40%)
             `,
           }}>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5"
           style={{
             backgroundImage: `
               linear-gradient(rgba(218, 165, 32, 0.4) 1px, transparent 1px),
               linear-gradient(90deg, rgba(218, 165, 32, 0.4) 1px, transparent 1px)
             `,
             backgroundSize: '50px 50px',
           }}>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-5 py-2 rounded-full mb-6"
               style={{
                 background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                 border: '1px solid rgba(218, 165, 32, 0.3)',
               }}>
            <Sparkles className="w-4 h-4 mr-2" style={{ color: '#DAA520' }} />
            <span className="text-sm font-semibold" style={{ color: '#DAA520' }}>
              Get Started Today
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Whether you need a service or want to offer your skills, we've got you covered
          </p>
        </div>

        {/* Two Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Request a Service Card */}
          <div 
            className="futuristic-card rounded-3xl p-[3px]"
            style={{
              background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
              boxShadow: '0 10px 50px rgba(218, 165, 32, 0.2)',
            }}
            data-testid="request-service-card"
          >
            <div 
              className="rounded-[calc(1.5rem-3px)] p-8 md:p-10 h-full relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #1a365d 0%, #0f2847 100%)',
              }}
            >
              {/* Decorative Corner Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-20 blur-2xl"
                   style={{ background: 'radial-gradient(circle, #DAA520 0%, transparent 70%)' }}></div>
              
              <div className="relative">
                {/* Icon */}
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                    boxShadow: '0 8px 24px rgba(218, 165, 32, 0.3)',
                  }}
                >
                  <Search className="w-8 h-8" style={{ color: '#0a1628' }} />
                </div>

                <h3 
                  className="text-2xl font-bold mb-3"
                  style={{ 
                    background: 'linear-gradient(90deg, #FFD700, #DAA520)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Request a Service
                </h3>
                
                <p className="text-white/60 mb-6 leading-relaxed">
                  Looking for a trusted artisan or service provider? Browse our verified professionals and get the job done right.
                </p>

                <ul className="space-y-3 mb-8">
                  {['Search thousands of verified vendors', 'Compare ratings and reviews', 'Contact vendors directly'].map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-white/70">
                      <ArrowRight className="w-4 h-4 mr-2" style={{ color: '#DAA520' }} />
                      {item}
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={handleFindService}
                  size="lg"
                  className="w-full h-14 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                    color: '#0a1628',
                  }}
                  data-testid="request-service-btn"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Find a Service
                </Button>
              </div>
            </div>
          </div>

          {/* Offer a Service Card */}
          <div 
            className="futuristic-card rounded-3xl p-[3px]"
            style={{
              background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
              boxShadow: '0 10px 50px rgba(218, 165, 32, 0.2)',
            }}
            data-testid="offer-service-card"
          >
            <div 
              className="rounded-[calc(1.5rem-3px)] p-8 md:p-10 h-full relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0f2847 0%, #1a365d 100%)',
              }}
            >
              {/* Decorative Corner Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-20 blur-2xl"
                   style={{ background: 'radial-gradient(circle, #DAA520 0%, transparent 70%)' }}></div>
              
              <div className="relative">
                {/* Icon */}
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                    boxShadow: '0 8px 24px rgba(218, 165, 32, 0.3)',
                  }}
                >
                  <Briefcase className="w-8 h-8" style={{ color: '#0a1628' }} />
                </div>

                <h3 
                  className="text-2xl font-bold mb-3"
                  style={{ 
                    background: 'linear-gradient(90deg, #FFD700, #DAA520)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Offer a Service
                </h3>
                
                <p className="text-white/60 mb-6 leading-relaxed">
                  Are you a skilled artisan or service provider? Join our platform and grow your business today.
                </p>

                <ul className="space-y-3 mb-8">
                  {['Create your professional profile', 'Reach thousands of customers', 'Manage bookings easily'].map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-white/70">
                      <ArrowRight className="w-4 h-4 mr-2" style={{ color: '#DAA520' }} />
                      {item}
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={handleBecomeVendor}
                  size="lg"
                  className="w-full h-14 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all border-2"
                  style={{
                    background: 'transparent',
                    borderColor: '#DAA520',
                    color: '#DAA520',
                  }}
                  data-testid="start-business-btn"
                >
                  <Briefcase className="w-5 h-5 mr-2" />
                  Start a Business
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
