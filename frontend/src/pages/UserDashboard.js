import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import axios from 'axios';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { 
  Home, Search, Heart, Calendar, MessageCircle, Bell, 
  ChevronRight, Clock, MapPin, Star, X, User, LogOut,
  FileText, CheckCircle, XCircle, Loader2
} from 'lucide-react';
import Navbar from '../components/Navbar';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function UserDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [serviceRequests, setServiceRequests] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [summaryRes, requestsRes, favoritesRes, bookingsRes, chatRes] = await Promise.all([
        axios.get(`${API}/user/dashboard-summary`, { withCredentials: true }),
        axios.get(`${API}/user/service-requests`, { withCredentials: true }),
        axios.get(`${API}/user/favorites`, { withCredentials: true }),
        axios.get(`${API}/user/bookings`, { withCredentials: true }),
        axios.get(`${API}/user/chat-history`, { withCredentials: true })
      ]);
      
      setDashboardData(summaryRes.data);
      setServiceRequests(requestsRes.data.requests || []);
      setFavorites(favoritesRes.data.favorites || []);
      setBookings(bookingsRes.data.bookings || []);
      setChatHistory(chatRes.data.conversations || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (vendorId) => {
    try {
      await axios.delete(`${API}/user/favorites/${vendorId}`, { withCredentials: true });
      setFavorites(prev => prev.filter(f => f.vendor_id !== vendorId));
      toast.success('Removed from favorites');
    } catch (error) {
      toast.error('Failed to remove favorite');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      await axios.patch(`${API}/user/bookings/${bookingId}/cancel`, {}, { withCredentials: true });
      setBookings(prev => prev.map(b => 
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      ));
      toast.success('Booking cancelled');
    } catch (error) {
      toast.error('Failed to cancel booking');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': case 'confirmed': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'requests', label: 'Service Requests', icon: FileText },
    { id: 'favorites', label: 'Saved Vendors', icon: Heart },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'chats', label: 'Chat History', icon: MessageCircle },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name?.split(' ')[0] || 'User'}!
          </h1>
          <p className="text-gray-600 mt-1">Manage your service requests and saved vendors</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      data-testid={`tab-${tab.id}`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
              
              <div className="mt-6 pt-6 border-t">
                <Button
                  onClick={() => navigate('/search')}
                  className="w-full bg-success hover:bg-success/90"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Find Services
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Overview Tab */}
            {activeTab === 'overview' && dashboardData && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Service Requests', value: dashboardData.summary?.service_requests || 0, icon: FileText, color: 'bg-blue-500' },
                    { label: 'Saved Vendors', value: dashboardData.summary?.favorites || 0, icon: Heart, color: 'bg-red-500' },
                    { label: 'Bookings', value: dashboardData.summary?.bookings || 0, icon: Calendar, color: 'bg-green-500' },
                    { label: 'Conversations', value: dashboardData.summary?.conversations || 0, icon: MessageCircle, color: 'bg-purple-500' },
                  ].map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
                        <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-gray-600">{stat.label}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent Requests */}
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-lg">Recent Requests</h3>
                      <button 
                        onClick={() => setActiveTab('requests')}
                        className="text-primary text-sm hover:underline"
                      >
                        View all
                      </button>
                    </div>
                    {dashboardData.recent_requests?.length > 0 ? (
                      <div className="space-y-3">
                        {dashboardData.recent_requests.map((req, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div>
                              <p className="font-medium text-sm">{req.vendor_name}</p>
                              <p className="text-xs text-gray-500">{req.service_type}</p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(req.status)}`}>
                              {req.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No recent requests</p>
                    )}
                  </div>

                  {/* Recent Bookings */}
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-lg">Recent Bookings</h3>
                      <button 
                        onClick={() => setActiveTab('bookings')}
                        className="text-primary text-sm hover:underline"
                      >
                        View all
                      </button>
                    </div>
                    {dashboardData.recent_bookings?.length > 0 ? (
                      <div className="space-y-3">
                        {dashboardData.recent_bookings.map((booking, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div>
                              <p className="font-medium text-sm">{booking.vendor_name}</p>
                              <p className="text-xs text-gray-500">{booking.date} at {booking.time}</p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No recent bookings</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Service Requests Tab */}
            {activeTab === 'requests' && (
              <div className="bg-white rounded-2xl shadow-sm">
                <div className="p-6 border-b">
                  <h2 className="text-xl font-semibold">Service Requests</h2>
                  <p className="text-gray-600 text-sm">Your inquiries to service providers</p>
                </div>
                {serviceRequests.length > 0 ? (
                  <div className="divide-y">
                    {serviceRequests.map((request) => (
                      <div key={request.id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3">
                              <h3 className="font-semibold text-lg">{request.vendor_name}</h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                                {request.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{request.service_type}</p>
                            <p className="text-sm text-gray-500 mt-2">{request.message}</p>
                            {request.preferred_date && (
                              <p className="text-sm text-gray-500 mt-2 flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                Preferred: {request.preferred_date} {request.preferred_time && `at ${request.preferred_time}`}
                              </p>
                            )}
                            <p className="text-xs text-gray-400 mt-2">
                              Sent on {new Date(request.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/vendor/${request.vendor_id}`)}
                          >
                            View Vendor
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No service requests yet</p>
                    <Button onClick={() => navigate('/search')} className="mt-4">
                      Find Services
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Favorites Tab */}
            {activeTab === 'favorites' && (
              <div className="bg-white rounded-2xl shadow-sm">
                <div className="p-6 border-b">
                  <h2 className="text-xl font-semibold">Saved Vendors</h2>
                  <p className="text-gray-600 text-sm">Your favorite service providers</p>
                </div>
                {favorites.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                    {favorites.map((favorite) => (
                      <div key={favorite.vendor_id} className="flex items-center p-4 bg-gray-50 rounded-xl">
                        <div className="w-16 h-16 rounded-xl bg-gray-200 overflow-hidden mr-4 flex-shrink-0">
                          {favorite.vendor_image ? (
                            <img 
                              src={favorite.vendor_image} 
                              alt={favorite.vendor_name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-primary/10">
                              <User className="w-8 h-8 text-primary" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold truncate">{favorite.vendor_name}</h3>
                          <p className="text-sm text-gray-600">{favorite.vendor_category}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/vendor/${favorite.vendor_id}`)}
                          >
                            View
                          </Button>
                          <button
                            onClick={() => handleRemoveFavorite(favorite.vendor_id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No saved vendors yet</p>
                    <Button onClick={() => navigate('/search')} className="mt-4">
                      Explore Vendors
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div className="bg-white rounded-2xl shadow-sm">
                <div className="p-6 border-b">
                  <h2 className="text-xl font-semibold">Booking History</h2>
                  <p className="text-gray-600 text-sm">Your scheduled appointments</p>
                </div>
                {bookings.length > 0 ? (
                  <div className="divide-y">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3">
                              <h3 className="font-semibold text-lg">{booking.vendor_name}</h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                                {booking.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{booking.service_type}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                              <span className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {booking.date}
                              </span>
                              <span className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                {booking.time}
                              </span>
                            </div>
                            {booking.notes && (
                              <p className="text-sm text-gray-500 mt-2">Notes: {booking.notes}</p>
                            )}
                          </div>
                          {booking.status === 'pending' && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleCancelBooking(booking.id)}
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No bookings yet</p>
                    <Button onClick={() => navigate('/search')} className="mt-4">
                      Book a Service
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Chat History Tab */}
            {activeTab === 'chats' && (
              <div className="bg-white rounded-2xl shadow-sm">
                <div className="p-6 border-b">
                  <h2 className="text-xl font-semibold">Chat History</h2>
                  <p className="text-gray-600 text-sm">Your conversations with vendors</p>
                </div>
                {chatHistory.length > 0 ? (
                  <div className="divide-y">
                    {chatHistory.map((conversation, index) => (
                      <div 
                        key={index} 
                        className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => {
                          const otherParticipant = conversation.participants?.find(p => p !== user?.id);
                          if (otherParticipant) navigate(`/chat/${otherParticipant}`);
                        }}
                      >
                        <div className="flex items-center">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                            <MessageCircle className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">
                              {conversation.vendor_info?.business_name || conversation.vendor_info?.name || 'Vendor'}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {conversation.vendor_info?.category || 'Service Provider'}
                            </p>
                            {conversation.messages?.length > 0 && (
                              <p className="text-sm text-gray-400 mt-1 truncate">
                                {conversation.messages[conversation.messages.length - 1]?.text}
                              </p>
                            )}
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No conversations yet</p>
                    <Button onClick={() => navigate('/search')} className="mt-4">
                      Find Vendors to Chat
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
