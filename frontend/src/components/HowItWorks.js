import React from 'react';
import { Search, UserCheck, MessageCircle, CheckCircle } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: Search,
    title: 'Search for Services',
    description: 'Search for the service you need using our easy search bar',
  },
  {
    id: 2,
    icon: UserCheck,
    title: 'Browse Artisans',
    description: 'Browse verified local artisans with ratings and reviews',
  },
  {
    id: 3,
    icon: MessageCircle,
    title: 'Contact Instantly',
    description: 'Contact or request service instantly via chat or WhatsApp',
  },
  {
    id: 4,
    icon: CheckCircle,
    title: 'Get the Job Done',
    description: 'Hire with confidence and get the job done professionally',
  }
];

export default function HowItWorks() {
  return (
    <div 
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a1628 0%, #1a365d 100%)',
      }}
      id="how-it-works"
      data-testid="how-it-works"
    >
      {/* Futuristic Grid Pattern */}
      <div className="absolute inset-0 opacity-5"
           style={{
             backgroundImage: `
               linear-gradient(rgba(218, 165, 32, 0.3) 1px, transparent 1px),
               linear-gradient(90deg, rgba(218, 165, 32, 0.3) 1px, transparent 1px)
             `,
             backgroundSize: '80px 80px',
           }}>
      </div>

      {/* Glowing Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
           style={{ background: 'radial-gradient(circle, rgba(218, 165, 32, 0.3) 0%, transparent 70%)' }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-5 py-2 rounded-full mb-6"
               style={{
                 background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                 border: '1px solid rgba(218, 165, 32, 0.3)',
               }}>
            <span className="text-sm font-semibold" style={{ color: '#DAA520' }}>
              Simple Process
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Finding the right service provider has never been easier. Follow these simple steps.
          </p>
        </div>

        {/* Steps with Connecting Line */}
        <div className="relative">
          {/* Connecting Gold Line */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-[2px] -translate-y-1/2"
               style={{
                 background: 'linear-gradient(90deg, transparent, #DAA520, #FFD700, #DAA520, transparent)',
               }}></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="relative" data-testid={`step-${step.id}`}>
                  {/* 3D Gold-Bordered Card */}
                  <div 
                    className="futuristic-card rounded-3xl p-[3px] h-full"
                    style={{
                      background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
                      boxShadow: '0 10px 40px rgba(218, 165, 32, 0.15)',
                    }}
                  >
                    <div 
                      className="rounded-[calc(1.5rem-3px)] p-6 md:p-8 h-full"
                      style={{
                        background: 'linear-gradient(135deg, #0f2847 0%, #1a365d 100%)',
                      }}
                    >
                      {/* Step Number Badge */}
                      <div 
                        className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center z-10"
                        style={{
                          background: 'linear-gradient(145deg, #DAA520, #B8860B)',
                          boxShadow: '0 8px 24px rgba(218, 165, 32, 0.4)',
                        }}
                      >
                        <span className="font-bold text-lg" style={{ color: '#0a1628' }}>{step.id}</span>
                      </div>

                      {/* Icon Container */}
                      <div 
                        className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mb-6"
                        style={{
                          background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.15), rgba(218, 165, 32, 0.05))',
                          border: '1px solid rgba(218, 165, 32, 0.3)',
                        }}
                      >
                        <Icon className="w-8 h-8 md:w-10 md:h-10" style={{ color: '#DAA520' }} strokeWidth={1.5} />
                      </div>

                      {/* Content */}
                      <h3 
                        className="text-xl font-bold mb-3"
                        style={{ 
                          background: 'linear-gradient(90deg, #FFD700, #DAA520)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {step.title}
                      </h3>
                      
                      <p className="text-white/60 leading-relaxed text-sm md:text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow Connector (visible on lg screens between cards) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-8 -translate-y-1/2 z-10">
                      <div 
                        className="w-full h-full rounded-full flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                          boxShadow: '0 4px 16px rgba(218, 165, 32, 0.3)',
                        }}
                      >
                        <span className="text-sm" style={{ color: '#0a1628' }}>→</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div 
          className="mt-16 rounded-3xl p-[2px]"
          style={{
            background: 'linear-gradient(90deg, transparent, #DAA520, #FFD700, #DAA520, transparent)',
          }}
        >
          <div 
            className="rounded-[calc(1.5rem-2px)] p-8 md:p-12"
            style={{
              background: 'linear-gradient(135deg, #0a1628 0%, #1a365d 100%)',
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div 
                  className="text-4xl font-bold mb-2"
                  style={{ 
                    background: 'linear-gradient(90deg, #DAA520, #FFD700)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >5000+</div>
                <p className="text-white/60">Verified Artisans</p>
              </div>
              <div>
                <div 
                  className="text-4xl font-bold mb-2"
                  style={{ 
                    background: 'linear-gradient(90deg, #DAA520, #FFD700)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >100%</div>
                <p className="text-white/60">Satisfaction Guarantee</p>
              </div>
              <div>
                <div 
                  className="text-4xl font-bold mb-2"
                  style={{ 
                    background: 'linear-gradient(90deg, #DAA520, #FFD700)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >24/7</div>
                <p className="text-white/60">Customer Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
