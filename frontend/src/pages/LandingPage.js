import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Scissors, Wrench, Utensils, Hammer, Navigation } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast } from 'sonner';

const categoryGroups = [
  {
    title: 'HOME REPAIRS & MAINTENANCE',
    items: [
      { name: 'Plumbing', icon: Wrench, image: 'https://images.unsplash.com/photo-1652990550645-c1fc90691ed2' },
      { name: 'Electrical Repairs', icon: Hammer, image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a' },
      { name: 'Carpentry', icon: Hammer, image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c' },
      { name: 'House Cleaning', icon: Hammer, image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952' },
      { name: 'Painting', icon: Hammer, image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828' },
      { name: 'AC & Refrigerator Repair', icon: Wrench, image: 'https://images.unsplash.com/photo-1635274594959-c0e40eb00cab' },
      { name: 'Generator Repair', icon: Wrench, image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da' },
    ]
  },
  {
    title: 'PERSONAL CARE & LIFESTYLE',
    items: [
      { name: 'Hairdressing', icon: Scissors, image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035' },
      { name: 'Barbing', icon: Scissors, image: 'https://images.unsplash.com/photo-1653758265969-b048bb0b328a' },
      { name: 'Makeup Services', icon: Scissors, image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8' },
      { name: 'Fitness Training', icon: Hammer, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b' },
    ]
  },
  {
    title: 'TECH & DIGITAL SERVICES',
    items: [
      { name: 'Graphic Design', icon: Hammer, image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9' },
      { name: 'Web Development', icon: Hammer, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085' },
      { name: 'Mobile App Development', icon: Hammer, image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c' },
      { name: 'Video Editing', icon: Hammer, image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d' },
      { name: 'UI/UX Design', icon: Hammer, image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d' },
      { name: 'Data Analysis', icon: Hammer, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71' },
      { name: 'Virtual Assistant', icon: Hammer, image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984' },
      { name: 'Social Media Management', icon: Hammer, image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113' },
    ]
  },
  {
    title: 'AUTO & MECHANICAL SERVICES',
    items: [
      { name: 'Car Mechanic', icon: Wrench, image: 'https://images.unsplash.com/photo-1708745427274-d5de5122fd57' },
      { name: 'Auto Electrician', icon: Wrench, image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc' },
      { name: 'Car Wash & Detailing', icon: Hammer, image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785' },
    ]
  },
  {
    title: 'EDUCATION & TRAINING',
    items: [
      { name: 'Home Tutor', icon: Hammer, image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b' },
      { name: 'Online Tutor', icon: Hammer, image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70' },
      { name: 'Driving Instructor', icon: Hammer, image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d' },
    ]
  },
  {
    title: 'EVENTS & HOSPITALITY',
    items: [
      { name: 'Event Planner', icon: Utensils, image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3' },
      { name: 'Catering Services', icon: Utensils, image: 'https://images.unsplash.com/photo-1665332195309-9d75071138f0' },
      { name: 'Photography & Videography', icon: Hammer, image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e' },
    ]
  },
];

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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="relative bg-gradient-to-br from-primary via-primary to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight mb-6" data-testid="hero-title">
              Find Trusted Local Vendors<br />Across Nigeria
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-12">
              Connect with skilled artisans, service providers, and businesses in your area
            </p>

            <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
              {!showLocation ? (
                <div className="space-y-4" data-testid="keyword-search-section">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <Input
                        data-testid="search-keyword-input"
                        placeholder="What service do you need? (e.g., barber, plumber, restaurant)"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleKeywordSearch()}
                        className="h-14 text-lg px-6 border-0 shadow-md focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </div>
                    <Button
                      data-testid="search-keyword-button"
                      onClick={handleKeywordSearch}
                      size="lg"
                      className="h-14 px-8 bg-primary hover:bg-primary/90 text-white text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                      <Search className="w-5 h-5 mr-2" />
                      Search
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4" data-testid="location-search-section">
                  <div className="text-left mb-2">
                    <p className="text-sm text-muted-foreground">Searching for: <span className="font-semibold text-foreground">{keyword}</span></p>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <Input
                        data-testid="search-location-input"
                        placeholder="Enter your location (e.g., Abuja, Lagos)"
                        value={useGPS ? 'Using GPS location' : location}
                        onChange={(e) => {
                          setLocation(e.target.value);
                          setUseGPS(false);
                        }}
                        onKeyPress={(e) => e.key === 'Enter' && handleLocationSearch()}
                        disabled={useGPS}
                        className="h-14 text-lg px-6 border-0 shadow-md focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </div>
                    <Button
                      data-testid="use-gps-button"
                      onClick={requestLocation}
                      size="lg"
                      variant="outline"
                      className="h-14 px-6 border-2"
                    >
                      <Navigation className="w-5 h-5 mr-2" />
                      Use GPS
                    </Button>
                    <Button
                      data-testid="search-location-button"
                      onClick={handleLocationSearch}
                      size="lg"
                      className="h-14 px-8 bg-destructive hover:bg-destructive/90 text-white text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                      Find Vendors
                    </Button>
                  </div>
                  <button
                    onClick={() => setShowLocation(false)}
                    className="text-sm text-muted-foreground hover:text-foreground underline"
                  >
                    ← Change search keyword
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-heading font-semibold tracking-tight mb-4">Popular Categories</h2>
          <p className="text-lg text-muted-foreground">Explore services by category</p>
        </div>

        {categoryGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-12">
            <h3 className="text-xl md:text-2xl font-heading font-semibold mb-6 text-primary">
              {group.title}
            </h3>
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
                    className="group relative overflow-hidden rounded-xl bg-card border border-border shadow-sm hover:shadow-lg transition-all duration-300"
                    data-testid={`category-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="aspect-[4/3] relative">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-2">
                        <Icon className="w-8 h-8 mb-2" />
                        <span className="text-sm md:text-base font-semibold text-center">{cat.name}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-secondary/50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-semibold tracking-tight mb-6">Are You a Vendor?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join Total Needs and connect with thousands of customers looking for your services
            </p>
            <Button
              data-testid="vendor-signup-button"
              size="lg"
              onClick={() => {
                const redirectUrl = window.location.origin + '/dashboard';
                window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
              }}
              className="h-12 px-8 bg-success hover:bg-success/90 text-white text-lg font-semibold shadow-lg"
            >
              List Your Business
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}