import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useAuth } from '../App';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import Navbar from '../components/Navbar';
import SubscriptionPlans from '../components/SubscriptionPlans';
import VerifiedBadge from '../components/VerifiedBadge';
import { toast } from 'sonner';
import { 
  Plus, X, Save, MapPin, Star, Eye, MessageCircle, TrendingUp, 
  Calendar, Crown, CheckCircle, Clock, XCircle, Settings, BarChart3
} from 'lucide-react';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const categories = [
  'Plumbing', 'Electrical Repairs', 'Carpentry', 'House Cleaning', 'Painting',
  'AC & Refrigerator Repair', 'Generator Repair', 'Hairdressing', 'Barbing',
  'Makeup Services', 'Fitness Training', 'Graphic Design', 'Web Development',
  'Mobile App Development', 'Video Editing', 'UI/UX Design', 'Data Analysis',
  'Virtual Assistant', 'Social Media Management', 'Car Mechanic', 'Auto Electrician',
  'Car Wash & Detailing', 'Home Tutor', 'Online Tutor', 'Driving Instructor',
  'Event Planner', 'Catering Services', 'Photography & Videography', 'Other'
];

function LocationPicker({ position, setPosition }) {
  const MapClickHandler = () => {
    useMapEvents({
      click(e) {
        setPosition([e.latlng.lat, e.latlng.lng]);
      },
    });
    return null;
  };

  return (
    <MapContainer
      center={position}
      zoom={13}
      style={{ height: '300px', width: '100%' }}
      className="rounded-xl"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap'
      />
      <MapClickHandler />
      {position && <Marker position={position} />}
    </MapContainer>
  );
}

export default function VendorDashboard() {
  const { user } = useAuth();
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [formData, setFormData] = useState({
    business_name: '',
    category: 'Barber',
    description: '',
    address: '',
    latitude: 9.0765,
    longitude: 7.3986,
    phone: '',
    email: '',
    hours: '',
    photos: [],
    price_range: ''
  });
  const [position, setPosition] = useState([9.0765, 7.3986]);
  const [photoUrl, setPhotoUrl] = useState('');

  useEffect(() => {
    fetchVendorData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchVendorData = async () => {
    try {
      const response = await axios.get(`${API}/vendors/me/profile`, { withCredentials: true });
      if (response.data) {
        setVendor(response.data);
        setFormData({
          business_name: response.data.business_name,
          category: response.data.category,
          description: response.data.description,
          address: response.data.address,
          latitude: response.data.latitude,
          longitude: response.data.longitude,
          phone: response.data.phone,
          email: response.data.email,
          hours: response.data.hours || '',
          photos: response.data.photos || [],
          price_range: response.data.price_range || ''
        });
        setPosition([response.data.latitude, response.data.longitude]);
        
        // Fetch bookings if vendor exists
        fetchBookings(response.data.vendor_id);
        fetchAnalytics(response.data.vendor_id);
      }
    } catch (error) {
      console.error('Error fetching vendor:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async (vendorId) => {
    try {
      const response = await axios.get(`${API}/bookings/vendor/${vendorId}`, { withCredentials: true });
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const fetchAnalytics = async (vendorId) => {
    try {
      const response = await axios.get(`${API}/analytics/vendor/${vendorId}`, { withCredentials: true });
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addPhoto = () => {
    if (photoUrl.trim() && formData.photos.length < 5) {
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, photoUrl.trim()]
      }));
      setPhotoUrl('');
    } else if (formData.photos.length >= 5) {
      toast.error('Maximum 5 photos allowed');
    }
  };

  const removePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const submitData = {
        ...formData,
        latitude: position[0],
        longitude: position[1]
      };

      if (vendor) {
        await axios.put(`${API}/vendors/${vendor.vendor_id}`, submitData, { withCredentials: true });
        toast.success('Profile updated successfully');
      } else {
        const response = await axios.post(`${API}/vendors`, submitData, { withCredentials: true });
        setVendor(response.data);
        toast.success('Profile created successfully! Your business is now live on Total Needs.');
      }
      fetchVendorData();
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newPos = [position.coords.latitude, position.coords.longitude];
          setPosition(newPos);
          toast.success('Location detected');
        },
        (error) => {
          toast.error('Unable to detect location');
        }
      );
    } else {
      toast.error('Geolocation not supported');
    }
  };

  const handleUpgrade = async (planId) => {
    try {
      const response = await axios.post(
        `${API}/subscription/initialize`,
        {
          plan: planId,
          email: user.email,
          callback_url: `${window.location.origin}/dashboard?payment=success`
        },
        { withCredentials: true }
      );
      
      // Redirect to Paystack
      window.location.href = response.data.authorization_url;
    } catch (error) {
      console.error('Payment error:', error);
      if (error.response?.status === 503) {
        toast.error('Payment service not configured. Please contact support.');
      } else {
        toast.error('Failed to initialize payment');
      }
    }
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      await axios.put(
        `${API}/bookings/${bookingId}/status`,
        { status },
        { withCredentials: true }
      );
      toast.success(`Booking ${status}`);
      if (vendor) {
        fetchBookings(vendor.vendor_id);
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Failed to update booking');
    }
  };

  // Check for payment success
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reference = params.get('reference') || params.get('trxref');
    
    if (reference) {
      verifyPayment(reference);
    }
  }, []);

  const verifyPayment = async (reference) => {
    try {
      const response = await axios.get(`${API}/subscription/verify/${reference}`, { withCredentials: true });
      if (response.data.status === 'success') {
        toast.success('Subscription activated successfully!');
        window.history.replaceState({}, document.title, '/dashboard');
        fetchVendorData();
      } else {
        toast.error('Payment verification failed');
      }
    } catch (error) {
      console.error('Verification error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Stats */}
        {vendor && (
          <div className="mb-8">
            <div className="bg-gradient-to-br from-primary via-blue-700 to-blue-900 rounded-3xl p-8 md:p-10 shadow-2xl text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl md:text-4xl font-heading font-bold">Welcome back, {user?.name}!</h2>
                      <VerifiedBadge verified={vendor.verified} size="large" />
                    </div>
                    <p className="text-white/80 text-lg">Manage your business profile and connect with customers</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Crown className="w-5 h-5 text-yellow-400" />
                      <span className="text-sm font-medium capitalize">{user?.subscription_plan || 'free'} Plan</span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 text-center md:text-right">
                    <p className="text-sm text-white/70 mb-1">Your Rating</p>
                    <div className="flex items-center space-x-2">
                      <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                      <span className="text-4xl font-bold">{vendor.rating.toFixed(1)}</span>
                      <span className="text-white/70">({vendor.review_count})</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                        <Eye className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{analytics?.total_messages || 0}</p>
                        <p className="text-xs text-white/70">Total Messages</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
                        <Star className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{analytics?.review_count || 0}</p>
                        <p className="text-xs text-white/70">Reviews</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{analytics?.total_bookings || 0}</p>
                        <p className="text-xs text-white/70">Bookings</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{analytics?.pending_bookings || 0}</p>
                        <p className="text-xs text-white/70">Pending</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Tabs */}
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
            <TabsTrigger value="profile" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
              <Settings className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            {vendor && (
              <>
                <TabsTrigger value="bookings" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Calendar className="w-4 h-4 mr-2" />
                  Bookings
                </TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics
                </TabsTrigger>
              </>
            )}
            <TabsTrigger value="subscription" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
              <Crown className="w-4 h-4 mr-2" />
              Subscription
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-10 shadow-xl">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl md:text-4xl font-heading font-bold" data-testid="dashboard-title">
                  {vendor ? 'Edit Your Profile' : 'Create Your Vendor Profile'}
                </h1>
                {vendor && (
                  <div className="px-4 py-2 bg-success/10 rounded-full">
                    <span className="text-sm font-semibold text-success">Profile Active</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="business_name">Business Name *</Label>
                    <Input
                      id="business_name"
                      name="business_name"
                      value={formData.business_name}
                      onChange={handleInputChange}
                      required
                      data-testid="business-name-input"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
                      required
                      data-testid="category-select"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    required
                    data-testid="description-textarea"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    data-testid="address-input"
                    className="mt-1"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label>Location on Map *</Label>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={detectLocation}
                      data-testid="detect-location-button"
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      Detect Location
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Click on the map to set your business location
                  </p>
                  <LocationPicker position={position} setPosition={setPosition} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      data-testid="phone-input"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      data-testid="email-input"
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="hours">Business Hours</Label>
                    <Input
                      id="hours"
                      name="hours"
                      value={formData.hours}
                      onChange={handleInputChange}
                      placeholder="e.g., Mon-Fri: 9am-6pm, Sat: 10am-4pm"
                      data-testid="hours-input"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="price_range">Price Range</Label>
                    <select
                      id="price_range"
                      name="price_range"
                      value={formData.price_range}
                      onChange={handleInputChange}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
                    >
                      <option value="">Select price range</option>
                      <option value="budget">Budget (₦)</option>
                      <option value="moderate">Moderate (₦₦)</option>
                      <option value="premium">Premium (₦₦₦)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <Label>Photos (Max 5)</Label>
                  <div className="flex gap-2 mb-3 mt-1">
                    <Input
                      value={photoUrl}
                      onChange={(e) => setPhotoUrl(e.target.value)}
                      placeholder="Enter photo URL"
                      data-testid="photo-url-input"
                    />
                    <Button
                      type="button"
                      onClick={addPhoto}
                      variant="outline"
                      data-testid="add-photo-button"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {formData.photos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={photo}
                          alt={`Photo ${index + 1}`}
                          className="w-full h-32 object-cover rounded-xl"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          className="absolute top-2 right-2 bg-destructive text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          data-testid={`remove-photo-${index}`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={saving}
                  className="w-full h-12 bg-primary hover:bg-primary/90 rounded-xl"
                  data-testid="save-profile-button"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Saving...' : vendor ? 'Update Profile' : 'Create Profile'}
                </Button>
              </form>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          {vendor && (
            <TabsContent value="bookings">
              <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-10 shadow-xl">
                <h2 className="text-2xl font-heading font-bold mb-6">Booking Requests</h2>
                
                {user?.subscription_plan !== 'pro' ? (
                  <div className="text-center py-12">
                    <Crown className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
                    <h3 className="text-xl font-semibold mb-2">Upgrade to Pro</h3>
                    <p className="text-muted-foreground mb-4">
                      Online booking is available with the Pro subscription plan.
                    </p>
                    <Button onClick={() => handleUpgrade('pro')} className="bg-gradient-to-r from-yellow-500 to-orange-500">
                      Upgrade Now
                    </Button>
                  </div>
                ) : bookings.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p>No booking requests yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.booking_id} className="border border-border rounded-xl p-5">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <h4 className="font-semibold">{booking.user_name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {booking.date} at {booking.time}
                            </p>
                            {booking.notes && (
                              <p className="text-sm text-muted-foreground mt-1">Notes: {booking.notes}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {booking.status === 'pending' ? (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => updateBookingStatus(booking.booking_id, 'confirmed')}
                                  className="bg-success hover:bg-success/90"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Confirm
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateBookingStatus(booking.booking_id, 'cancelled')}
                                  className="text-destructive border-destructive"
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Decline
                                </Button>
                              </>
                            ) : (
                              <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                                booking.status === 'confirmed' ? 'bg-success/10 text-success' :
                                booking.status === 'cancelled' ? 'bg-destructive/10 text-destructive' :
                                'bg-gray-100 text-gray-600'
                              }`}>
                                {booking.status}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>
          )}

          {/* Analytics Tab */}
          {vendor && (
            <TabsContent value="analytics">
              <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-10 shadow-xl">
                <h2 className="text-2xl font-heading font-bold mb-6">Business Analytics</h2>
                
                {user?.subscription_plan === 'free' ? (
                  <div className="text-center py-12">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-semibold mb-2">Unlock Analytics</h3>
                    <p className="text-muted-foreground mb-4">
                      Detailed analytics is available with Premium or Pro subscription.
                    </p>
                    <Button onClick={() => handleUpgrade('premium')} className="bg-primary">
                      Upgrade to Premium
                    </Button>
                  </div>
                ) : analytics ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                        <h4 className="text-sm font-medium text-blue-600 mb-1">Total Reviews</h4>
                        <p className="text-3xl font-bold text-blue-900">{analytics.review_count}</p>
                      </div>
                      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                        <h4 className="text-sm font-medium text-green-600 mb-1">Average Rating</h4>
                        <p className="text-3xl font-bold text-green-900">{analytics.rating.toFixed(1)}</p>
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                        <h4 className="text-sm font-medium text-purple-600 mb-1">Total Bookings</h4>
                        <p className="text-3xl font-bold text-purple-900">{analytics.total_bookings}</p>
                      </div>
                    </div>

                    {/* Rating Distribution */}
                    <div className="border border-border rounded-xl p-6">
                      <h4 className="font-semibold mb-4">Rating Distribution</h4>
                      <div className="space-y-2">
                        {[5, 4, 3, 2, 1].map((star) => {
                          const count = analytics.rating_distribution?.[star] || 0;
                          const percentage = analytics.review_count > 0 ? (count / analytics.review_count) * 100 : 0;
                          return (
                            <div key={star} className="flex items-center gap-3">
                              <span className="w-4 text-sm">{star}</span>
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-yellow-400 rounded-full transition-all"
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                              <span className="text-sm text-muted-foreground w-8">{count}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Recent Reviews */}
                    {analytics.recent_reviews?.length > 0 && (
                      <div className="border border-border rounded-xl p-6">
                        <h4 className="font-semibold mb-4">Recent Reviews</h4>
                        <div className="space-y-3">
                          {analytics.recent_reviews.map((review) => (
                            <div key={review.review_id} className="border-b border-border last:border-0 pb-3 last:pb-0">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-medium">{review.user_name}</span>
                                <div className="flex items-center">
                                  {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                  ))}
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground">{review.comment}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    Loading analytics...
                  </div>
                )}
              </div>
            </TabsContent>
          )}

          {/* Subscription Tab */}
          <TabsContent value="subscription">
            <SubscriptionPlans 
              currentPlan={user?.subscription_plan || 'free'} 
              onUpgrade={handleUpgrade}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
