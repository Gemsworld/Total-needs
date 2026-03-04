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

      <StatsSection />

      <CollapsibleCategories onCategoryClick={handleCategoryClick} />

      <FeaturedVendors />

      <HowItWorks />

      <Testimonials />

      <VendorCTA />

      <Footer />
    </div>
  );
}
