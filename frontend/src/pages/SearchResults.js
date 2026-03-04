import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, MapPin, Phone, MessageCircle, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AdvancedSearchFilters from '../components/AdvancedSearchFilters';
import VerifiedBadge from '../components/VerifiedBadge';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('relevance');
  const navigate = useNavigate();

  const keyword = searchParams.get('keyword');
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const location = searchParams.get('location');

  useEffect(() => {
    searchVendors();
  }, [keyword, lat, lng, filters, sortBy]);

  const searchVendors = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API}/search`, {
        keyword: keyword || '',
        latitude: lat ? parseFloat(lat) : null,
        longitude: lng ? parseFloat(lng) : null,
        radius: filters.distance || 50,
        min_rating: filters.rating || null,
        price_range: filters.priceRange || null,
        verified_only: filters.verified || false,
        sort_by: sortBy
      });
      setVendors(response.data);
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Failed to search vendors');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const handleWhatsApp = (phone) => {
    const formattedPhone = phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${formattedPhone}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-blue-700 to-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center text-white/80 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </button>
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-2" data-testid="search-results-title">
            Search Results for "{keyword}"
          </h1>
          <p className="text-white/80">
            {vendors.length} vendor{vendors.length !== 1 ? 's' : ''} found
            {location && ` near ${location}`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Sort */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <AdvancedSearchFilters 
              onApplyFilters={handleApplyFilters}
              onClearFilters={handleClearFilters}
            />
            
            {Object.keys(filters).length > 0 && (
              <div className="flex flex-wrap gap-2">
                {filters.rating > 0 && (
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    {filters.rating}+ Stars
                  </Badge>
                )}
                {filters.verified && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Verified Only
                  </Badge>
                )}
                {filters.distance && filters.distance !== 50 && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    Within {filters.distance}km
                  </Badge>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 px-3 rounded-lg border border-input bg-background text-sm"
              data-testid="sort-select"
            >
              <option value="relevance">Relevance</option>
              <option value="distance">Distance</option>
              <option value="rating">Rating</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : vendors.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-2xl border border-border" data-testid="no-results-message">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No vendors found</h3>
              <p className="text-muted-foreground mb-6">
                We couldn't find any vendors matching your search. Try adjusting your filters or search for something else.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={() => setFilters({})} variant="outline">
                  Clear Filters
                </Button>
                <Button onClick={() => navigate('/')} className="bg-primary hover:bg-primary/90">
                  New Search
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.map((vendor, index) => (
              <div
                key={vendor.vendor_id}
                data-testid={`vendor-card-${index}`}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-300"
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
                      <span className="text-5xl font-bold text-primary/30">{vendor.business_name[0]}</span>
                    </div>
                  )}
                </Link>

                {/* Featured/Verified badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {vendor.verified && <VerifiedBadge verified={true} size="small" />}
                  {vendor.subscription_plan === 'pro' && (
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                      Featured
                    </Badge>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <Link to={`/vendor/${vendor.vendor_id}`}>
                      <h3 className="text-lg font-semibold hover:text-primary transition-colors line-clamp-1">
                        {vendor.business_name}
                      </h3>
                    </Link>
                    {vendor.rating > 0 && (
                      <div className="flex items-center space-x-1 text-sm bg-yellow-50 px-2 py-1 rounded-lg">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{vendor.rating.toFixed(1)}</span>
                        <span className="text-muted-foreground">({vendor.review_count})</span>
                      </div>
                    )}
                  </div>

                  <Badge variant="secondary" className="mb-3">
                    {vendor.category}
                  </Badge>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {vendor.description}
                  </p>

                  <div className="flex items-center text-sm text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4 mr-1 flex-shrink-0 text-destructive" />
                    <span className="truncate">{vendor.address}</span>
                    {vendor.distance !== undefined && (
                      <span className="ml-2 font-semibold text-primary whitespace-nowrap">
                        {vendor.distance} km
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.preventDefault();
                        handleWhatsApp(vendor.phone);
                      }}
                      className="flex-1 rounded-xl"
                      data-testid={`whatsapp-button-${index}`}
                    >
                      <MessageCircle className="w-4 h-4 mr-1" />
                      WhatsApp
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => navigate(`/vendor/${vendor.vendor_id}`)}
                      className="flex-1 bg-primary hover:bg-primary/90 rounded-xl"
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
