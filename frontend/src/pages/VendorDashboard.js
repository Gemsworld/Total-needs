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
import Navbar from '../components/Navbar';
import { toast } from 'sonner';
import { Plus, X, Save, MapPin, Star, Eye, MessageCircle, TrendingUp, Calendar, DollarSign } from 'lucide-react';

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
      className="rounded-lg"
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
    photos: []
  });
  const [position, setPosition] = useState([9.0765, 7.3986]);
  const [photoUrl, setPhotoUrl] = useState('');

  useEffect(() => {
    const fetchVendor = async () => {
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
            photos: response.data.photos || []
          });
          setPosition([response.data.latitude, response.data.longitude]);
        }
      } catch (error) {
        console.error('Error fetching vendor:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, []);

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
        {vendor && (
          <div className="mb-8">
            <div className="bg-gradient-to-br from-primary via-blue-700 to-blue-900 rounded-3xl p-8 md:p-10 shadow-2xl text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">Welcome back, {user?.name}!</h2>
                    <p className="text-white/80 text-lg">Manage your business profile and connect with customers</p>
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

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                        <Eye className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">324</p>
                        <p className="text-xs text-white/70">Profile Views</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">23</p>
                        <p className="text-xs text-white/70">New Messages</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">12</p>
                        <p className="text-xs text-white/70">Bookings</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">+45%</p>
                        <p className="text-xs text-white/70">Growth</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-800">Business Info</h3>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Business Name</p>
                  <p className="font-semibold text-gray-800">{vendor.business_name}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-800">Category</h3>
                  <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                    <Star className="w-5 h-5 text-success" />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Service Type</p>
                  <p className="font-semibold text-gray-800">{vendor.category}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-800">Location</h3>
                  <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-destructive" />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-semibold text-gray-800 line-clamp-2">{vendor.address}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-10 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl md:text-4xl font-heading font-bold" data-testid="dashboard-title">
              {vendor ? 'Edit Your Profile' : 'Create Your Vendor Profile'}
            </h1>
            {vendor && (
              <div className="px-4 py-2 bg-success/10 rounded-full">
                <span className="text-sm font-semibold text-success">✓ Profile Active</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="business_name">Business Name *</Label>
              <Input
                id="business_name"
                name="business_name"
                value={formData.business_name}
                onChange={handleInputChange}
                required
                data-testid="business-name-input"
              />
            </div>

            <div>
              <Label htmlFor="category">Category *</Label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                required
                data-testid="category-select"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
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
                />
              </div>
            </div>

            <div>
              <Label htmlFor="hours">Business Hours</Label>
              <Input
                id="hours"
                name="hours"
                value={formData.hours}
                onChange={handleInputChange}
                placeholder="e.g., Mon-Fri: 9am-6pm, Sat: 10am-4pm"
                data-testid="hours-input"
              />
            </div>

            <div>
              <Label>Photos (Max 5)</Label>
              <div className="flex gap-2 mb-3">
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
                      className="w-full h-32 object-cover rounded-lg"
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
              className="w-full bg-primary hover:bg-primary/90"
              data-testid="save-profile-button"
            >
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : vendor ? 'Update Profile' : 'Create Profile'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
