import React from 'react';
import { Button } from './ui/button';
import { CheckCircle, TrendingUp, Users, Award, Sparkles } from 'lucide-react';

export default function VendorCTA() {
  return (
    <div 
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a365d 50%, #0f2847 100%)',
      }}
      data-testid="vendor-cta"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5"
           style={{
             backgroundImage: `
               linear-gradient(rgba(218, 165, 32, 0.4) 1px, transparent 1px),
               linear-gradient(90deg, rgba(218, 165, 32, 0.4) 1px, transparent 1px)
             `,
             backgroundSize: '50px 50px',
           }}>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
           style={{ background: 'radial-gradient(circle, #DAA520 0%, transparent 70%)' }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center px-5 py-2 rounded-full mb-6"
                 style={{
                   background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                   border: '1px solid rgba(218, 165, 32, 0.3)',
                 }}>
              <Sparkles className="w-4 h-4 mr-2" style={{ color: '#DAA520' }} />
              <span className="text-sm font-semibold" style={{ color: '#DAA520' }}>
                For Business Owners
              </span>
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight text-white">
              Grow Your Business with{' '}
              <span 
                style={{ 
                  background: 'linear-gradient(90deg, #DAA520, #FFD700)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Total Needs
              </span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/60 mb-8 leading-relaxed">
              Join thousands of successful vendors reaching customers across Nigeria. 
              Get discovered, build your reputation, and grow your revenue.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Users, text: 'Connect with thousands of ready-to-buy customers' },
                { icon: TrendingUp, text: 'Increase your bookings by up to 300%' },
                { icon: Award, text: 'Build trust with verified reviews and ratings' },
                { icon: CheckCircle, text: 'Manage everything from one dashboard' }
              ].map((feature, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div 
                    className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                    style={{
                      background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                      border: '1px solid rgba(218, 165, 32, 0.3)',
                    }}
                  >
                    <feature.icon className="w-4 h-4" style={{ color: '#DAA520' }} />
                  </div>
                  <p className="text-base text-white/70">{feature.text}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                data-testid="vendor-signup-button"
                size="lg"
                onClick={() => {
                  const redirectUrl = window.location.origin + '/dashboard';
                  window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
                }}
                className="h-16 px-10 text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                style={{
                  background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                  color: '#0a1628',
                }}
              >
                Start Free Today
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="h-16 px-10 text-lg font-semibold rounded-2xl transition-all border-2"
                style={{
                  borderColor: '#DAA520',
                  color: '#DAA520',
                  background: 'transparent',
                }}
              >
                Learn More
              </Button>
            </div>

            <p className="mt-6 text-sm text-white/50">
              <span style={{ color: '#FFD700' }}>Limited Time:</span> First 3 months completely FREE. No credit card required.
            </p>
          </div>

          {/* Image Side with 3D Card Effect */}
          <div className="order-1 lg:order-2 relative">
            {/* Main Image Card with Gold Border */}
            <div 
              className="relative rounded-3xl p-[3px]"
              style={{
                background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
                boxShadow: '0 20px 60px rgba(218, 165, 32, 0.2)',
              }}
            >
              <div 
                className="rounded-[calc(1.5rem-3px)] overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #1a365d, #0f2847)',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1659904577828-85836db5a45f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWxzJTIwTmlnZXJpYW4lMjB3b3JrZXJzfGVufDB8fHx8MTc3NTA0MTkxNHww&ixlib=rb-4.1.0&q=85"
                  alt="Nigerian Professional"
                  className="w-full h-80 md:h-96 object-cover opacity-80"
                />
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 40%, rgba(10, 22, 40, 0.8) 100%)',
                  }}
                ></div>
              </div>
            </div>

            {/* Floating Stats Card - Bottom Left */}
            <div 
              className="absolute -bottom-6 -left-6 rounded-2xl p-[2px]"
              style={{
                background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                boxShadow: '0 10px 40px rgba(218, 165, 32, 0.3)',
              }}
            >
              <div 
                className="rounded-[calc(1rem-2px)] p-5"
                style={{
                  background: 'linear-gradient(135deg, #0f2847, #1a365d)',
                }}
              >
                <div className="flex items-center space-x-4">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                    }}
                  >
                    <TrendingUp className="w-7 h-7" style={{ color: '#0a1628' }} />
                  </div>
                  <div>
                    <p 
                      className="text-2xl font-bold"
                      style={{ 
                        background: 'linear-gradient(90deg, #DAA520, #FFD700)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >300%</p>
                    <p className="text-xs text-white/50">Avg. Growth Rate</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge - Top Right */}
            <div 
              className="absolute -top-4 -right-4 rounded-2xl p-[2px]"
              style={{
                background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                boxShadow: '0 8px 32px rgba(218, 165, 32, 0.3)',
              }}
            >
              <div 
                className="rounded-[calc(1rem-2px)] px-4 py-3"
                style={{
                  background: 'linear-gradient(135deg, #0f2847, #1a365d)',
                }}
              >
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-1">
                    {[1, 2, 3].map((i) => (
                      <div 
                        key={i} 
                        className="w-6 h-6 rounded-full border-2"
                        style={{
                          background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                          borderColor: '#0f2847',
                        }}
                      ></div>
                    ))}
                  </div>
                  <p className="text-sm font-semibold" style={{ color: '#DAA520' }}>5000+ Vendors</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
