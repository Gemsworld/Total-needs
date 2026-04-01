import React from 'react';
import { Star, MapPin, ArrowRight, Award } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

const featuredVendors = [
  {
    id: 1,
    name: 'Elite Barbing Salon',
    category: 'Barbing',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033',
    rating: 4.9,
    reviews: 234,
    location: 'Victoria Island, Lagos',
    startingPrice: '₦2,500',
    featured: true
  },
  {
    id: 2,
    name: 'TechPro Developers',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    rating: 5.0,
    reviews: 189,
    location: 'Lekki, Lagos',
    startingPrice: '₦50,000',
    featured: true
  },
  {
    id: 3,
    name: 'Royal Catering Services',
    category: 'Catering',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033',
    rating: 4.8,
    reviews: 156,
    location: 'Abuja',
    startingPrice: '₦15,000',
    featured: true
  }
];

export default function FeaturedVendors() {
  const navigate = useNavigate();

  return (
    <div 
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a365d 0%, #0a1628 50%, #0f2847 100%)',
      }}
      data-testid="featured-vendors"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5"
           style={{
             backgroundImage: `
               linear-gradient(rgba(218, 165, 32, 0.3) 1px, transparent 1px),
               linear-gradient(90deg, rgba(218, 165, 32, 0.3) 1px, transparent 1px)
             `,
             backgroundSize: '50px 50px',
           }}>
      </div>

      {/* Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl"
           style={{ background: 'radial-gradient(circle, #DAA520 0%, transparent 70%)' }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-5 py-2 rounded-full mb-6"
               style={{
                 background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                 border: '1px solid rgba(218, 165, 32, 0.3)',
               }}>
            <Award className="w-4 h-4 mr-2" style={{ color: '#DAA520' }} />
            <span className="text-sm font-semibold" style={{ color: '#DAA520' }}>
              Premium Listings
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 text-white">
            Featured Service Providers
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Top-rated professionals trusted by thousands of Nigerians
          </p>
        </div>

        {/* Vendor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featuredVendors.map((vendor) => (
            <div
              key={vendor.id}
              className="group futuristic-card"
              data-testid={`vendor-card-${vendor.id}`}
            >
              {/* Gold Border Container */}
              <div 
                className="rounded-3xl p-[3px] transition-all duration-500"
                style={{
                  background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
                  boxShadow: '0 10px 40px rgba(218, 165, 32, 0.15)',
                }}
              >
                <div 
                  className="rounded-[calc(1.5rem-3px)] overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #0f2847, #1a365d)',
                  }}
                >
                  {/* Featured Badge */}
                  <div className="absolute top-6 right-6 z-10">
                    <div 
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{
                        background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                        color: '#0a1628',
                      }}
                    >
                      FEATURED
                    </div>
                  </div>

                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={vendor.image}
                      alt={vendor.name}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-110 transition-all duration-500"
                    />
                    <div 
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(180deg, transparent 40%, rgba(10, 22, 40, 0.9) 100%)',
                      }}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 
                          className="text-xl font-bold mb-1 transition-colors"
                          style={{ 
                            background: 'linear-gradient(90deg, #FFD700, #DAA520)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}
                        >
                          {vendor.name}
                        </h3>
                        <p className="text-sm text-white/50">{vendor.category}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-white">{vendor.rating}</span>
                        <span className="text-sm text-white/50">({vendor.reviews})</span>
                      </div>
                    </div>

                    <div className="flex items-center text-sm text-white/50 mb-4">
                      <MapPin className="w-4 h-4 mr-1" style={{ color: '#DAA520' }} />
                      <span>{vendor.location}</span>
                    </div>

                    <div 
                      className="flex items-center justify-between pt-4"
                      style={{ borderTop: '1px solid rgba(218, 165, 32, 0.2)' }}
                    >
                      <div>
                        <p className="text-xs text-white/40">Starting from</p>
                        <p 
                          className="text-lg font-bold"
                          style={{ color: '#DAA520' }}
                        >{vendor.startingPrice}</p>
                      </div>
                      <Button
                        onClick={() => navigate('/search?keyword=' + vendor.category)}
                        className="rounded-xl transition-all"
                        style={{
                          background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                          color: '#0a1628',
                        }}
                      >
                        View Profile
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            onClick={() => navigate('/search?keyword=')}
            size="lg"
            variant="outline"
            className="h-14 px-8 rounded-2xl border-2 transition-all hover:scale-105"
            style={{
              borderColor: '#DAA520',
              color: '#DAA520',
              background: 'transparent',
            }}
          >
            View All Featured Providers
          </Button>
        </div>
      </div>
    </div>
  );
}
