import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Navigation } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CollapsibleCategories from '../components/CollapsibleCategories';
import FeaturedVendors from '../components/FeaturedVendors';
import StatsSection from '../components/StatsSection';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import VendorCTA from '../components/VendorCTA';
import { toast } from 'sonner';

export default function LandingPage() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [showLocation, setShowLocation] = useState(false);
  const [useGPS, setUseGPS] = useState(false);
  const [coordinates, setCoordinates] = useState(null);
  const navigate = useNavigate();

  const handleKeywordSearch = () => {
    if (!keyword.trim()) {
      toast.error('Please enter a service to search for');
      return;
    }
    setShowLocation(true);
  };

  const handleLocationSearch = () => {
    if (useGPS && coordinates) {
      navigate(`/search?keyword=${encodeURIComponent(keyword)}&lat=${coordinates.lat}&lng=${coordinates.lng}`);
    } else if (location.trim()) {
      navigate(`/search?keyword=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`);
    } else {
      navigate(`/search?keyword=${encodeURIComponent(keyword)}`);
    }
  };

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoordinates({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setUseGPS(true);
          toast.success('Location detected successfully');
        },
        (error) => {
          toast.error('Unable to detect location. Please enter manually.');
          setUseGPS(false);
        }
      );
    } else {
      toast.error('Geolocation is not supported by your browser');
    }
  };

  const handleCategoryClick = (categoryName) => {
    setKeyword(categoryName);
    setShowLocation(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="relative bg-gradient-to-br from-primary via-blue-700 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.08),transparent_50%)]"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-destructive rounded-full blur-3xl"></div>
          </div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="text-sm font-medium">🇳🇬 Nigeria's #1 Local Services Platform</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-6 leading-tight" data-testid="hero-title">
              Find Trusted Local Vendors<br />
              <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Across Nigeria</span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-12 leading-relaxed">
              Connect with skilled artisans, service providers, and businesses in your area
            </p>

            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 backdrop-blur-lg">
              {!showLocation ? (
                <div className="space-y-4" data-testid="keyword-search-section">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <Input
                        data-testid="search-keyword-input"
                        placeholder="What service do you need? (e.g., barber, plumber, web developer)"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleKeywordSearch()}
                        className="h-16 text-lg px-6 border-2 border-gray-200 focus:border-primary rounded-2xl shadow-sm"
                      />
                    </div>
                    <Button
                      data-testid="search-keyword-button"
                      onClick={handleKeywordSearch}
                      size="lg"
                      className="h-16 px-10 bg-primary hover:bg-primary/90 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                    >
                      <Search className="w-5 h-5 mr-2" />
                      Search
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4" data-testid="location-search-section">
                  <div className="text-left mb-3">
                    <p className="text-sm text-muted-foreground">Searching for: <span className="font-semibold text-foreground text-base">{keyword}</span></p>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <Input
                        data-testid="search-location-input"
                        placeholder="Enter your location (e.g., Abuja, Lagos, Port Harcourt)"
                        value={useGPS ? 'Using GPS location' : location}
                        onChange={(e) => {
                          setLocation(e.target.value);
                          setUseGPS(false);
                        }}
                        onKeyPress={(e) => e.key === 'Enter' && handleLocationSearch()}
                        disabled={useGPS}
                        className="h-16 text-lg px-6 border-2 border-gray-200 focus:border-primary rounded-2xl shadow-sm"
                      />
                    </div>
                    <Button
                      data-testid="use-gps-button"
                      onClick={requestLocation}
                      size="lg"
                      variant="outline"
                      className="h-16 px-6 border-2 border-primary text-primary hover:bg-primary/5 rounded-2xl"
                    >
                      <Navigation className="w-5 h-5 mr-2" />
                      Use GPS
                    </Button>
                    <Button
                      data-testid="search-location-button"
                      onClick={handleLocationSearch}
                      size="lg"
                      className="h-16 px-10 bg-destructive hover:bg-destructive/90 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                    >
                      Find Vendors
                    </Button>
                  </div>
                  <button
                    onClick={() => setShowLocation(false)}
                    className="text-sm text-muted-foreground hover:text-foreground underline transition-colors"
                  >
                    ← Change search keyword
                  </button>
                </div>
              )}
            </div>
            
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-white/80">
              <span>Popular searches:</span>
              {['Barber', 'Plumber', 'Web Developer', 'Catering'].map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setKeyword(term);
                    setShowLocation(true);
                  }}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4">
            Explore Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find trusted professionals across Nigeria for all your needs
          </p>
        </div>

        {categoryGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-16">
            <div className="flex items-center mb-8">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
              <h3 className="text-xl md:text-2xl font-heading font-bold px-6 text-primary">
                {group.title}
              </h3>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {group.items.map((cat, index) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={index}
                    onClick={() => {
                      setKeyword(cat.name);
                      setShowLocation(true);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group relative"
                    data-testid={`category-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="relative bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary/20 transform hover:-translate-y-2">
                      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300" 
                           style={{ backgroundImage: `linear-gradient(135deg, ${cat.color.split(' ')[0].replace('from-', '')}, ${cat.color.split(' ')[1].replace('to-', '')})` }}>
                      </div>
                      
                      <div className="relative z-10 flex flex-col items-center">
                        <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${cat.color} 
                                      flex items-center justify-center mb-4 shadow-lg 
                                      transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                          <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2} />
                        </div>
                        
                        <h4 className="text-sm md:text-base font-semibold text-center text-gray-800 group-hover:text-primary transition-colors">
                          {cat.name}
                        </h4>
                      </div>
                      
                      <div className="absolute -bottom-1 -right-1 w-20 h-20 bg-gradient-to-br opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity"
                           style={{ backgroundImage: `linear-gradient(135deg, ${cat.color.split(' ')[0].replace('from-', '')}, ${cat.color.split(' ')[1].replace('to-', '')})` }}>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="relative bg-gradient-to-br from-success via-emerald-600 to-green-700 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.08),transparent_50%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-block mb-6 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <span className="text-sm font-medium text-white">For Business Owners</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight mb-6 text-white">
              Are You a Vendor?
            </h2>
            
            <p className="text-lg md:text-xl text-white/95 mb-10 leading-relaxed">
              Join Total Needs and connect with thousands of customers looking for your services.<br />
              Get discovered, grow your business, and increase your revenue.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                data-testid="vendor-signup-button"
                size="lg"
                onClick={() => {
                  const redirectUrl = window.location.origin + '/dashboard';
                  window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
                }}
                className="h-16 px-10 bg-white hover:bg-gray-50 text-success text-lg font-bold rounded-2xl shadow-2xl hover:shadow-xl transition-all"
              >
                List Your Business Free
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="h-16 px-10 bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg font-semibold rounded-2xl transition-all"
              >
                Learn More
              </Button>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: '🎯', title: 'Get Discovered', desc: 'Reach customers actively searching for your services' },
                { icon: '📈', title: 'Grow Revenue', desc: 'Increase bookings and build your client base' },
                { icon: '⭐', title: 'Build Trust', desc: 'Collect reviews and showcase your expertise' }
              ].map((feature, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-white/80">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}