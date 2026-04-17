import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Star, MapPin, Phone, Mail, Clock, MessageCircle, ArrowLeft, Calendar, Shield, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { useAuth } from '../App';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BookingCalendar from '../components/BookingCalendar';
import SocialShare, { ShareButton } from '../components/SocialShare';
import VerifiedBadge from '../components/VerifiedBadge';
import LocationTracker from '../components/LocationTracker';
import { toast } from 'sonner';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function VendorDetail() {
  const { vendorId } = useParams();
  const [vendor, setVendor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [showLocationTracker, setShowLocationTracker] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const [vendorRes, reviewsRes] = await Promise.all([
          axios.get(`${API}/vendors/${vendorId}`),
          axios.get(`${API}/reviews/vendor/${vendorId}`)
        ]);
        setVendor(vendorRes.data);
        setReviews(reviewsRes.data);
        
        // Check if vendor is in favorites
        if (user) {
          try {
            const favRes = await axios.get(`${API}/user/favorites/${vendorId}/check`, { withCredentials: true });
            setIsFavorite(favRes.data.is_favorite);
          } catch (err) {
            // Silently handle favorites check failure - non-critical
            console.debug('Favorites check skipped:', err.message);
          }
        }
      } catch (error) {
        console.error('Error fetching vendor:', error);
        toast.error('Failed to load vendor details');
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, [vendorId, user]);

  const toggleFavorite = async () => {
    if (!user) {
      toast.error('Please login to save vendors');
      return;
    }

    try {
      if (isFavorite) {
        await axios.delete(`${API}/user/favorites/${vendorId}`, { withCredentials: true });
        setIsFavorite(false);
        toast.success('Removed from favorites');
      } else {
        await axios.post(`${API}/user/favorites/${vendorId}`, {}, { withCredentials: true });
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
    } catch (error) {
      toast.error('Failed to update favorites');
    }
  };

  const handleWhatsApp = () => {
    const formattedPhone = vendor.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${formattedPhone}`, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:${vendor.phone}`;
  };

  const handleChat = () => {
    if (!user) {
      toast.error('Please login to send messages');
      const redirectUrl = window.location.origin + '/dashboard';
      setTimeout(() => {
        window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
      }, 1000);
      return;
    }
    navigate(`/chat/${vendor.user_id}`);
  };

  const handleBooking = async (booking) => {
    if (!user) {
      toast.error('Please login to book an appointment');
      return;
    }

    try {
      await axios.post(
        `${API}/bookings`,
        {
          vendor_id: vendorId,
          date: booking.date.toISOString().split('T')[0],
          time: booking.time,
          notes: ''
        },
        { withCredentials: true }
      );
      toast.success('Booking request sent! The vendor will confirm shortly.');
      setShowBooking(false);
    } catch (error) {
      console.error('Booking error:', error);
      if (error.response?.status === 403) {
        toast.error('This vendor does not accept online bookings');
      } else if (error.response?.status === 409) {
        toast.error('This time slot is no longer available');
      } else {
        toast.error('Failed to create booking');
      }
    }
  };

  const submitReview = async () => {
    if (!user) {
      toast.error('Please login to leave a review');
      return;
    }

    if (!comment.trim()) {
      toast.error('Please write a comment');
      return;
    }

    setSubmitting(true);
    try {
      const response = await axios.post(
        `${API}/reviews`,
        {
          vendor_id: vendorId,
          rating,
          comment
        },
        { withCredentials: true }
      );
      setReviews([response.data, ...reviews]);
      setComment('');
      setRating(5);
      toast.success('Review submitted successfully');
      
      const vendorRes = await axios.get(`${API}/vendors/${vendorId}`);
      setVendor(vendorRes.data);
    } catch (error) {
      console.error('Review error:', error);
      toast.error('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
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

  if (!vendor) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Vendor not found</h2>
            <Button onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Search
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Photos Gallery */}
            {vendor.photos && vendor.photos.length > 0 && (
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={vendor.photos[0]}
                  alt={vendor.business_name}
                  className="w-full h-80 md:h-96 object-cover"
                  data-testid="vendor-main-image"
                />
                {vendor.photos.length > 1 && (
                  <div className="grid grid-cols-4 gap-1 mt-1">
                    {vendor.photos.slice(1, 5).map((photo, index) => (
                      <img
                        key={index}
                        src={photo}
                        alt={`${vendor.business_name} ${index + 2}`}
                        className="w-full h-24 object-cover"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Vendor Info Card */}
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl md:text-3xl font-heading font-bold" data-testid="vendor-name">
                      {vendor.business_name}
                    </h1>
                    <VerifiedBadge verified={vendor.verified} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="text-sm">
                      {vendor.category}
                    </Badge>
                    {vendor.subscription_plan === 'pro' && (
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                        Featured
                      </Badge>
                    )}
                  </div>
                </div>
                
                {vendor.rating > 0 && (
                  <div className="text-center md:text-right bg-yellow-50 p-4 rounded-xl">
                    <div className="flex items-center space-x-2 mb-1">
                      <Star className="w-7 h-7 fill-yellow-400 text-yellow-400" />
                      <span className="text-3xl font-bold">{vendor.rating.toFixed(1)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {vendor.review_count} review{vendor.review_count !== 1 ? 's' : ''}
                    </p>
                  </div>
                )}
              </div>

              <p className="text-base leading-relaxed mb-6" data-testid="vendor-description">
                {vendor.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-xl">
                  <MapPin className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold mb-1">Address</p>
                    <p className="text-sm text-muted-foreground">{vendor.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-xl">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold mb-1">Phone</p>
                    <p className="text-sm text-muted-foreground">{vendor.phone}</p>
                  </div>
                </div>

                {vendor.email && (
                  <div className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-xl">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold mb-1">Email</p>
                      <p className="text-sm text-muted-foreground">{vendor.email}</p>
                    </div>
                  </div>
                )}

                {vendor.hours && (
                  <div className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-xl">
                    <Clock className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold mb-1">Hours</p>
                      <p className="text-sm text-muted-foreground">{vendor.hours}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={handleWhatsApp}
                  className="bg-success hover:bg-success/90 text-white"
                  data-testid="whatsapp-contact-button"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button
                  onClick={handleCall}
                  variant="outline"
                  data-testid="call-button"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
                <Button
                  onClick={handleChat}
                  className="bg-primary hover:bg-primary/90"
                  data-testid="chat-button"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat
                </Button>
                <Button
                  onClick={toggleFavorite}
                  variant={isFavorite ? "default" : "outline"}
                  className={isFavorite ? "bg-red-500 hover:bg-red-600 text-white" : ""}
                  data-testid="favorite-button"
                >
                  <Heart className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-current' : ''}`} />
                  {isFavorite ? 'Saved' : 'Save'}
                </Button>
                {vendor.subscription_plan === 'pro' && (
                  <Button
                    onClick={() => setShowBooking(!showBooking)}
                    variant={showBooking ? "secondary" : "outline"}
                    data-testid="book-button"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    {showBooking ? 'Hide Calendar' : 'Book Appointment'}
                  </Button>
                )}
                <Button
                  onClick={() => setShowLocationTracker(true)}
                  variant="outline"
                  className="border-orange-500 text-orange-600 hover:bg-orange-50"
                  data-testid="track-me-button"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Track Me
                </Button>
                <ShareButton vendor={vendor} variant="outline" />
              </div>
            </div>

            {/* Location Tracker Modal */}
            {showLocationTracker && (
              <LocationTracker
                vendorName={vendor.business_name}
                vendorAddress={vendor.address}
                onClose={() => setShowLocationTracker(false)}
              />
            )}

            {/* Booking Calendar */}
            {showBooking && vendor.subscription_plan === 'pro' && (
              <BookingCalendar vendorId={vendorId} onBook={handleBooking} />
            )}

            {/* Reviews Section */}
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-heading font-semibold mb-6">Reviews</h2>

              {user && (
                <div className="mb-8 p-5 bg-secondary/30 rounded-xl">
                  <h3 className="font-semibold mb-3">Leave a Review</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110"
                        data-testid={`rating-star-${star}`}
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm text-muted-foreground">({rating}/5)</span>
                  </div>
                  <Textarea
                    placeholder="Share your experience with this vendor..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="mb-4"
                    rows={4}
                    data-testid="review-comment-textarea"
                  />
                  <Button
                    onClick={submitReview}
                    disabled={submitting}
                    className="bg-primary hover:bg-primary/90"
                    data-testid="submit-review-button"
                  >
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </div>
              )}

              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Star className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No reviews yet. Be the first to review!</p>
                  </div>
                ) : (
                  reviews.map((review) => (
                    <div key={review.review_id} className="border-b border-border pb-4 last:border-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{review.user_name}</p>
                          <div className="flex items-center space-x-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {new Date(review.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Location Map */}
            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm sticky top-24">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-destructive" />
                Location
              </h3>
              <div className="h-64 rounded-xl overflow-hidden mb-4">
                <MapContainer
                  center={[vendor.latitude, vendor.longitude]}
                  zoom={15}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  />
                  <Marker position={[vendor.latitude, vendor.longitude]}>
                    <Popup>{vendor.business_name}</Popup>
                  </Marker>
                </MapContainer>
              </div>
              <p className="text-sm text-muted-foreground">{vendor.address}</p>
            </div>

            {/* Share Section */}
            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Share this Vendor</h3>
              <SocialShare vendor={vendor} size="default" />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
