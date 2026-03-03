import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Star, MapPin, Phone, Mail, Clock, MessageCircle, StarIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { useAuth } from '../App';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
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
      } catch (error) {
        console.error('Error fetching vendor:', error);
        toast.error('Failed to load vendor details');
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, [vendorId]);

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {vendor.photos && vendor.photos.length > 0 && (
              <div className="mb-6 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={vendor.photos[0]}
                  alt={vendor.business_name}
                  className="w-full h-96 object-cover"
                  data-testid="vendor-main-image"
                />
              </div>
            )}

            <div className="bg-card rounded-xl border border-border p-6 shadow-sm mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-heading font-bold mb-2" data-testid="vendor-name">
                    {vendor.business_name}
                  </h1>
                  <Badge variant="secondary" className="mb-2">
                    {vendor.category}
                  </Badge>
                </div>
                {vendor.rating > 0 && (
                  <div className="text-right">
                    <div className="flex items-center space-x-2 mb-1">
                      <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                      <span className="text-2xl font-bold">{vendor.rating.toFixed(1)}</span>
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
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold mb-1">Address</p>
                    <p className="text-sm text-muted-foreground">{vendor.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold mb-1">Phone</p>
                    <p className="text-sm text-muted-foreground">{vendor.phone}</p>
                  </div>
                </div>

                {vendor.email && (
                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold mb-1">Email</p>
                      <p className="text-sm text-muted-foreground">{vendor.email}</p>
                    </div>
                  </div>
                )}

                {vendor.hours && (
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold mb-1">Hours</p>
                      <p className="text-sm text-muted-foreground">{vendor.hours}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={handleWhatsApp}
                  className="bg-success hover:bg-success/90"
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
              </div>
            </div>

            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              <h2 className="text-2xl font-heading font-semibold mb-6">Reviews</h2>

              {user && (
                <div className="mb-8 p-4 bg-secondary/30 rounded-lg">
                  <h3 className="font-semibold mb-3">Leave a Review</h3>
                  <div className="flex items-center space-x-2 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110"
                        data-testid={`rating-star-${star}`}
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <Textarea
                    placeholder="Share your experience..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="mb-3"
                    rows={3}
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
                  <p className="text-muted-foreground text-center py-8">
                    No reviews yet. Be the first to review!
                  </p>
                ) : (
                  reviews.map((review) => (
                    <div key={review.review_id} className="border-b border-border pb-4 last:border-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{review.user_name}</p>
                          <div className="flex items-center space-x-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {new Date(review.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-6 shadow-sm sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Location</h3>
              <div className="h-64 rounded-lg overflow-hidden">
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
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
