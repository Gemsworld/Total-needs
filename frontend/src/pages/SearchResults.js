import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, MapPin, Phone, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const keyword = searchParams.get('keyword');
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const location = searchParams.get('location');

  useEffect(() => {
    const searchVendors = async () => {
      try {
        const response = await axios.post(`${API}/search`, {
          keyword: keyword || '',
          latitude: lat ? parseFloat(lat) : null,
          longitude: lng ? parseFloat(lng) : null,
          radius: 50
        });
        setVendors(response.data);
      } catch (error) {
        console.error('Search error:', error);
        toast.error('Failed to search vendors');
      } finally {
        setLoading(false);
      }
    };

    searchVendors();
  }, [keyword, lat, lng]);

  const handleWhatsApp = (phone) => {
    const formattedPhone = phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${formattedPhone}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-2" data-testid="search-results-title">
            Search Results for "{keyword}"
          </h1>
          <p className="text-white/80">
            {vendors.length} vendor{vendors.length !== 1 ? 's' : ''} found
            {location && ` near ${location}`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {vendors.length === 0 ? (
          <div className="text-center py-16" data-testid="no-results-message">
            <p className="text-xl text-muted-foreground mb-6">No vendors found matching your search</p>
            <Button onClick={() => navigate('/')} className="bg-primary hover:bg-primary/90">
              Try Another Search
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.map((vendor, index) => (
              <div
                key={vendor.vendor_id}
                data-testid={`vendor-card-${index}`}
                className="group relative overflow-hidden rounded-xl bg-card border border-border shadow-sm hover:shadow-md transition-all duration-300"
              >
                <Link to={`/vendor/${vendor.vendor_id}`}>
                  {vendor.photos && vendor.photos.length > 0 ? (
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={vendor.photos[0]}
                        alt={vendor.business_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                      <span className="text-4xl font-bold text-primary/30">{vendor.business_name[0]}</span>
                    </div>
                  )}
                </Link>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <Link to={`/vendor/${vendor.vendor_id}`}>
                      <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                        {vendor.business_name}
                      </h3>
                    </Link>
                    {vendor.rating > 0 && (
                      <div className="flex items-center space-x-1 text-sm">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{vendor.rating.toFixed(1)}</span>
                      </div>
                    )}
                  </div>

                  <Badge variant="secondary" className="mb-2">
                    {vendor.category}
                  </Badge>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {vendor.description}
                  </p>

                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                    <span className="truncate">{vendor.address}</span>
                    {vendor.distance && (
                      <span className="ml-2 font-semibold text-primary">
                        {vendor.distance} km
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleWhatsApp(vendor.phone)}
                      className="flex-1"
                      data-testid={`whatsapp-button-${index}`}
                    >
                      <MessageCircle className="w-4 h-4 mr-1" />
                      WhatsApp
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => navigate(`/vendor/${vendor.vendor_id}`)}
                      className="flex-1 bg-primary hover:bg-primary/90"
                      data-testid={`view-details-button-${index}`}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
