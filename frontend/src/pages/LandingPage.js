import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Navigation, ArrowRight, Briefcase } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSlider from '../components/HeroSlider';
import CollapsibleCategories from '../components/CollapsibleCategories';
import FeaturedVendors from '../components/FeaturedVendors';
import StatsSection from '../components/StatsSection';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import VendorCTA from '../components/VendorCTA';
import GetStartedSection from '../components/GetStartedSection';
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBecomeVendor = () => {
    const redirectUrl = window.location.origin + '/dashboard';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative text-white overflow-hidden">
        {/* Blue 3D Abstract Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/12707786/pexels-photo-12707786.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940)',
          }}
        ></div>
        {/* Dark blue overlay - reduced opacity */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(10, 22, 40, 0.85) 0%, rgba(26, 54, 93, 0.8) 50%, rgba(15, 40, 71, 0.85) 100%)',
          }}
        ></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-5"
             style={{
               backgroundImage: `
                 linear-gradient(rgba(218, 165, 32, 0.3) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(218, 165, 32, 0.3) 1px, transparent 1px)
               `,
               backgroundSize: '60px 60px',
             }}>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge with Gold Accent */}
            <div className="inline-flex items-center mb-6 px-5 py-2 rounded-full"
                 style={{
                   background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(218, 165, 32, 0.1))',
                   border: '1px solid rgba(218, 165, 32, 0.3)',
                 }}>
              <span className="text-sm font-medium" style={{ color: '#DAA520' }}>Nigeria's #1 Local Services Platform</span>
            </div>
            
            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight mb-6 leading-tight" data-testid="hero-title">
              Find Trusted Local Services<br />
              <span 
                style={{ 
                  background: 'linear-gradient(90deg, #DAA520, #FFD700, #DAA520)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >Near You</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed max-w-3xl mx-auto">
              Connect with verified artisans and service providers in your area quickly and safely.
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Button
                onClick={() => document.getElementById('search-section').scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                className="h-14 px-8 font-semibold rounded-xl shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                  color: '#0a1628',
                }}
                data-testid="find-service-btn"
              >
                <Search className="w-5 h-5 mr-2" />
                Find a Service
              </Button>
              <Button
                onClick={handleBecomeVendor}
                size="lg"
                variant="outline"
                className="h-14 px-8 font-semibold rounded-xl border-2"
                style={{
                  borderColor: '#DAA520',
                  color: '#DAA520',
                  background: 'transparent',
                }}
                data-testid="become-vendor-btn"
              >
                <Briefcase className="w-5 h-5 mr-2" />
                Become a Vendor
              </Button>
            </div>

            {/* Search Box with 3D Gold Border */}
            <div 
              id="search-section" 
              className="rounded-3xl p-[3px]"
              style={{
                background: 'linear-gradient(145deg, #DAA520, #B8860B, #8B6914)',
                boxShadow: '0 20px 60px rgba(218, 165, 32, 0.2)',
              }}
            >
              <div className="bg-white rounded-[calc(1.5rem-3px)] p-6 md:p-8">
                {!showLocation ? (
                  <div className="space-y-4" data-testid="keyword-search-section">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                          data-testid="search-keyword-input"
                          placeholder="Search for plumbing, electrician, carpenter..."
                          value={keyword}
                          onChange={(e) => setKeyword(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleKeywordSearch()}
                          className="h-14 md:h-16 text-base md:text-lg pl-12 pr-6 border-2 border-gray-200 focus:border-[#DAA520] rounded-2xl shadow-sm text-gray-900 placeholder:text-gray-400"
                          style={{ color: '#1a1a1a', caretColor: '#DAA520' }}
                        />
                      </div>
                      <Button
                        data-testid="search-keyword-button"
                        onClick={handleKeywordSearch}
                        size="lg"
                        className="h-14 md:h-16 px-8 md:px-10 text-base md:text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                        style={{
                          background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                          color: '#0a1628',
                        }}
                      >
                        <Search className="w-5 h-5 mr-2" />
                        Search
                      </Button>
                    </div>
                    <p className="text-sm text-gray-500 text-center">
                      Search by service type, artisan name, or category
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4" data-testid="location-search-section">
                    <div className="text-left mb-3">
                      <p className="text-sm text-muted-foreground">Searching for: <span className="font-semibold text-foreground text-base">{keyword}</span></p>
                    </div>
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1 relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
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
                          className="h-14 md:h-16 text-base md:text-lg pl-12 pr-6 border-2 border-gray-200 focus:border-[#DAA520] rounded-2xl shadow-sm placeholder:text-gray-400"
                          style={{ color: useGPS ? '#16a34a' : '#1a1a1a', caretColor: '#DAA520' }}
                        />
                      </div>
                      <Button
                        data-testid="use-gps-button"
                        onClick={requestLocation}
                        size="lg"
                        variant="outline"
                        className={`h-14 md:h-16 px-6 border-2 rounded-2xl ${useGPS ? 'border-success text-success bg-success/5' : ''}`}
                        style={!useGPS ? { borderColor: '#DAA520', color: '#B8860B' } : {}}
                      >
                        <Navigation className="w-5 h-5 mr-2" />
                        {useGPS ? 'GPS Active' : 'Use GPS'}
                      </Button>
                      <Button
                        data-testid="search-location-button"
                        onClick={handleLocationSearch}
                        size="lg"
                        className="h-14 md:h-16 px-8 md:px-10 text-base md:text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                        style={{
                          background: 'linear-gradient(135deg, #DAA520, #B8860B)',
                          color: '#0a1628',
                        }}
                      >
                        Find Vendors
                        <ArrowRight className="w-5 h-5 ml-2" />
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
            </div>
            
            {/* Popular Searches */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-white/60">
              <span>Popular:</span>
              {['Barber', 'Plumber', 'Electrician', 'Carpenter', 'Web Developer'].map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setKeyword(term);
                    setShowLocation(true);
                  }}
                  className="px-4 py-2 rounded-full transition-all hover:scale-105"
                  style={{
                    background: 'rgba(218, 165, 32, 0.1)',
                    border: '1px solid rgba(218, 165, 32, 0.3)',
                    color: '#DAA520',
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Slider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <HeroSlider />
      </div>

      {/* Stats Section */}
      <StatsSection />

      {/* Service Categories */}
      <CollapsibleCategories onCategoryClick={handleCategoryClick} />

      {/* Featured Vendors */}
      <FeaturedVendors />

      {/* How It Works / Guides */}
      <HowItWorks />

      {/* Get Started Section */}
      <GetStartedSection />

      {/* Testimonials */}
      <Testimonials />

      {/* Vendor CTA */}
      <VendorCTA />

      <Footer />
    </div>
  );
}
