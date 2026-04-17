import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../App';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import Navbar from '../components/Navbar';
import AdminSecuritySettings from '../components/AdminSecuritySettings';
import AdminAnalytics from '../components/AdminAnalytics';
import { toast } from 'sonner';
import {
  Shield, Users, Store, CheckCircle, XCircle, Clock, Star,
  TrendingUp, AlertCircle, Search, ChevronLeft, ChevronRight,
  Trash2, UserCog, Activity, BarChart3, Eye, Settings, PieChart
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [verifications, setVerifications] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Pagination and filters
  const [verificationFilter, setVerificationFilter] = useState('pending');
  const [vendorSearch, setVendorSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [currentPage, setCurrentPage] = useState({ verifications: 0, vendors: 0, users: 0 });
  const [totals, setTotals] = useState({ verifications: 0, vendors: 0, users: 0 });
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    checkAdminAccess();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isAdmin) {
      fetchStats();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin && activeTab === 'verifications') {
      fetchVerifications();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, activeTab, verificationFilter, currentPage.verifications]);

  useEffect(() => {
    if (isAdmin && activeTab === 'vendors') {
      fetchVendors();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, activeTab, vendorSearch, currentPage.vendors]);

  useEffect(() => {
    if (isAdmin && activeTab === 'users') {
      fetchUsers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, activeTab, userSearch, currentPage.users]);

  useEffect(() => {
    if (isAdmin && activeTab === 'logs') {
      fetchLogs();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, activeTab]);

  const checkAdminAccess = async () => {
    try {
      const response = await axios.get(`${API}/admin/check`, { withCredentials: true });
      setIsAdmin(response.data.is_admin);
      if (!response.data.is_admin) {
        toast.error('Admin access required');
        navigate('/');
      }
    } catch (error) {
      console.error('Admin check failed:', error);
      toast.error('Access denied');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/admin/stats`, { withCredentials: true });
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const fetchVerifications = async () => {
    try {
      const response = await axios.get(`${API}/admin/verifications`, {
        params: {
          status: verificationFilter === 'all' ? null : verificationFilter,
          skip: currentPage.verifications * ITEMS_PER_PAGE,
          limit: ITEMS_PER_PAGE
        },
        withCredentials: true
      });
      setVerifications(response.data.verifications);
      setTotals(prev => ({ ...prev, verifications: response.data.total }));
    } catch (error) {
      console.error('Failed to fetch verifications:', error);
    }
  };

  const fetchVendors = async () => {
    try {
      const response = await axios.get(`${API}/admin/vendors`, {
        params: {
          search: vendorSearch || null,
          skip: currentPage.vendors * ITEMS_PER_PAGE,
          limit: ITEMS_PER_PAGE
        },
        withCredentials: true
      });
      setVendors(response.data.vendors);
      setTotals(prev => ({ ...prev, vendors: response.data.total }));
    } catch (error) {
      console.error('Failed to fetch vendors:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API}/admin/users`, {
        params: {
          search: userSearch || null,
          skip: currentPage.users * ITEMS_PER_PAGE,
          limit: ITEMS_PER_PAGE
        },
        withCredentials: true
      });
      setUsers(response.data.users);
      setTotals(prev => ({ ...prev, users: response.data.total }));
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const fetchLogs = async () => {
    try {
      const response = await axios.get(`${API}/admin/logs`, {
        params: { limit: 50 },
        withCredentials: true
      });
      setLogs(response.data.logs);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    }
  };

  const handleVerificationAction = async (verificationId, status) => {
    try {
      await axios.put(
        `${API}/admin/verifications/${verificationId}`,
        { status },
        { withCredentials: true }
      );
      toast.success(`Verification ${status}`);
      fetchVerifications();
      fetchStats();
    } catch (error) {
      console.error('Verification action failed:', error);
      toast.error('Action failed');
    }
  };

  const handleToggleVerification = async (vendorId, verified) => {
    try {
      await axios.put(
        `${API}/admin/vendors/${vendorId}/verify`,
        { verified },
        { withCredentials: true }
      );
      toast.success(`Vendor ${verified ? 'verified' : 'unverified'}`);
      fetchVendors();
      fetchStats();
    } catch (error) {
      console.error('Toggle verification failed:', error);
      toast.error('Action failed');
    }
  };

  const handleDeleteVendor = async (vendorId, businessName) => {
    if (!window.confirm(`Are you sure you want to delete "${businessName}"? This action cannot be undone.`)) {
      return;
    }
    
    try {
      await axios.delete(`${API}/admin/vendors/${vendorId}`, { withCredentials: true });
      toast.success('Vendor deleted');
      fetchVendors();
      fetchStats();
    } catch (error) {
      console.error('Delete vendor failed:', error);
      toast.error('Failed to delete vendor');
    }
  };

  const handleUpdateUserRole = async (userId, role) => {
    try {
      await axios.put(
        `${API}/admin/users/${userId}/role`,
        { role },
        { withCredentials: true }
      );
      toast.success(`User role updated to ${role}`);
      fetchUsers();
    } catch (error) {
      console.error('Update role failed:', error);
      toast.error('Failed to update role');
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

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-heading font-bold text-white" data-testid="admin-dashboard-title">
                Admin Dashboard
              </h1>
              <p className="text-slate-400">Manage verifications, vendors, and users</p>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Store className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.total_vendors}</p>
                  <p className="text-xs text-slate-400">Total Vendors</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.verified_vendors}</p>
                  <p className="text-xs text-slate-400">Verified</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.pending_verifications}</p>
                  <p className="text-xs text-slate-400">Pending</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.total_users}</p>
                  <p className="text-xs text-slate-400">Users</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.total_reviews}</p>
                  <p className="text-xs text-slate-400">Reviews</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.subscriptions.premium + stats.subscriptions.pro}</p>
                  <p className="text-xs text-slate-400">Paid Subs</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-800/50 p-1 rounded-xl border border-slate-700 flex-wrap">
            <TabsTrigger 
              value="overview" 
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white text-slate-300"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="analytics"
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white text-slate-300"
            >
              <PieChart className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger 
              value="verifications"
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white text-slate-300"
            >
              <Shield className="w-4 h-4 mr-2" />
              Verifications
              {stats?.pending_verifications > 0 && (
                <span className="ml-2 px-2 py-0.5 text-xs bg-yellow-500 text-white rounded-full">
                  {stats.pending_verifications}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger 
              value="vendors"
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white text-slate-300"
            >
              <Store className="w-4 h-4 mr-2" />
              Vendors
            </TabsTrigger>
            <TabsTrigger 
              value="users"
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white text-slate-300"
            >
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger 
              value="logs"
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white text-slate-300"
            >
              <Activity className="w-4 h-4 mr-2" />
              Activity Logs
            </TabsTrigger>
            <TabsTrigger 
              value="security"
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white text-slate-300"
            >
              <Settings className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
          </TabsList>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <AdminAnalytics />
          </TabsContent>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Subscription Breakdown */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-4">Subscription Breakdown</h3>
                {stats && (
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-400">Free</span>
                        <span className="text-sm text-white">{stats.subscriptions.free}</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-slate-500 rounded-full"
                          style={{ width: `${(stats.subscriptions.free / stats.total_users) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-400">Premium</span>
                        <span className="text-sm text-white">{stats.subscriptions.premium}</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${(stats.subscriptions.premium / stats.total_users) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-400">Pro</span>
                        <span className="text-sm text-white">{stats.subscriptions.pro}</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
                          style={{ width: `${(stats.subscriptions.pro / stats.total_users) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Recent Activity */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-4">Last 7 Days Activity</h3>
                {stats && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Store className="w-5 h-5 text-blue-400" />
                        <span className="text-slate-300">New Vendors</span>
                      </div>
                      <span className="text-xl font-bold text-white">{stats.recent_activity.vendors}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Star className="w-5 h-5 text-yellow-400" />
                        <span className="text-slate-300">New Reviews</span>
                      </div>
                      <span className="text-xl font-bold text-white">{stats.recent_activity.reviews}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-green-400" />
                        <span className="text-slate-300">New Bookings</span>
                      </div>
                      <span className="text-xl font-bold text-white">{stats.recent_activity.bookings}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Verifications Tab */}
          <TabsContent value="verifications">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h3 className="text-lg font-semibold text-white">Verification Requests</h3>
                <div className="flex gap-2">
                  {['pending', 'approved', 'rejected', 'all'].map((filter) => (
                    <Button
                      key={filter}
                      size="sm"
                      variant={verificationFilter === filter ? 'default' : 'outline'}
                      onClick={() => {
                        setVerificationFilter(filter);
                        setCurrentPage(prev => ({ ...prev, verifications: 0 }));
                      }}
                      className={verificationFilter === filter ? 'bg-primary' : 'border-slate-600 text-slate-300'}
                    >
                      {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              {verifications.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No verification requests found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {verifications.map((v) => (
                    <div key={v.verification_id} className="bg-slate-700/30 rounded-xl p-5 border border-slate-600">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-lg font-semibold text-white">
                              {v.vendor?.business_name || 'Unknown Vendor'}
                            </h4>
                            <Badge variant={
                              v.status === 'pending' ? 'secondary' :
                              v.status === 'approved' ? 'default' : 'destructive'
                            } className={
                              v.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                              v.status === 'approved' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                            }>
                              {v.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-400 mb-1">
                            <span className="text-slate-500">Category:</span> {v.vendor?.category}
                          </p>
                          <p className="text-sm text-slate-400 mb-1">
                            <span className="text-slate-500">Email:</span> {v.user?.email}
                          </p>
                          <p className="text-sm text-slate-400">
                            <span className="text-slate-500">Requested:</span> {new Date(v.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        
                        {v.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleVerificationAction(v.verification_id, 'approved')}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleVerificationAction(v.verification_id, 'rejected')}
                              className="border-red-500 text-red-400 hover:bg-red-500/10"
                            >
                              <XCircle className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Pagination */}
                  {totals.verifications > ITEMS_PER_PAGE && (
                    <div className="flex items-center justify-between pt-4">
                      <p className="text-sm text-slate-400">
                        Showing {currentPage.verifications * ITEMS_PER_PAGE + 1} - {Math.min((currentPage.verifications + 1) * ITEMS_PER_PAGE, totals.verifications)} of {totals.verifications}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={currentPage.verifications === 0}
                          onClick={() => setCurrentPage(prev => ({ ...prev, verifications: prev.verifications - 1 }))}
                          className="border-slate-600"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={(currentPage.verifications + 1) * ITEMS_PER_PAGE >= totals.verifications}
                          onClick={() => setCurrentPage(prev => ({ ...prev, verifications: prev.verifications + 1 }))}
                          className="border-slate-600"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Vendors Tab */}
          <TabsContent value="vendors">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h3 className="text-lg font-semibold text-white">Manage Vendors</h3>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search vendors..."
                    value={vendorSearch}
                    onChange={(e) => {
                      setVendorSearch(e.target.value);
                      setCurrentPage(prev => ({ ...prev, vendors: 0 }));
                    }}
                    className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                </div>
              </div>

              {vendors.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Store className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No vendors found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-slate-400 text-sm border-b border-slate-700">
                        <th className="pb-3">Business</th>
                        <th className="pb-3">Category</th>
                        <th className="pb-3">Rating</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3">Plan</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vendors.map((vendor) => (
                        <tr key={vendor.vendor_id} className="border-b border-slate-700/50">
                          <td className="py-4">
                            <div className="flex items-center space-x-3">
                              {vendor.photos?.[0] ? (
                                <img src={vendor.photos[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                              ) : (
                                <div className="w-10 h-10 rounded-lg bg-slate-600 flex items-center justify-center">
                                  <span className="text-lg font-bold text-slate-400">{vendor.business_name[0]}</span>
                                </div>
                              )}
                              <div>
                                <p className="text-white font-medium">{vendor.business_name}</p>
                                <p className="text-xs text-slate-400">{vendor.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 text-slate-300">{vendor.category}</td>
                          <td className="py-4">
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-400" />
                              <span className="text-white">{vendor.rating?.toFixed(1) || '0.0'}</span>
                            </div>
                          </td>
                          <td className="py-4">
                            {vendor.verified ? (
                              <Badge className="bg-green-500/20 text-green-400">Verified</Badge>
                            ) : (
                              <Badge className="bg-slate-500/20 text-slate-400">Unverified</Badge>
                            )}
                          </td>
                          <td className="py-4">
                            <Badge className={
                              vendor.subscription_plan === 'pro' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' :
                              vendor.subscription_plan === 'premium' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-500/20 text-slate-400'
                            }>
                              {vendor.subscription_plan}
                            </Badge>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center justify-end space-x-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => navigate(`/vendor/${vendor.vendor_id}`)}
                                className="text-slate-400 hover:text-white"
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleToggleVerification(vendor.vendor_id, !vendor.verified)}
                                className={vendor.verified ? 'text-green-400 hover:text-green-300' : 'text-slate-400 hover:text-white'}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteVendor(vendor.vendor_id, vendor.business_name)}
                                className="text-red-400 hover:text-red-300"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Pagination */}
                  {totals.vendors > ITEMS_PER_PAGE && (
                    <div className="flex items-center justify-between pt-4">
                      <p className="text-sm text-slate-400">
                        Showing {currentPage.vendors * ITEMS_PER_PAGE + 1} - {Math.min((currentPage.vendors + 1) * ITEMS_PER_PAGE, totals.vendors)} of {totals.vendors}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={currentPage.vendors === 0}
                          onClick={() => setCurrentPage(prev => ({ ...prev, vendors: prev.vendors - 1 }))}
                          className="border-slate-600"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={(currentPage.vendors + 1) * ITEMS_PER_PAGE >= totals.vendors}
                          onClick={() => setCurrentPage(prev => ({ ...prev, vendors: prev.vendors + 1 }))}
                          className="border-slate-600"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h3 className="text-lg font-semibold text-white">Manage Users</h3>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search users..."
                    value={userSearch}
                    onChange={(e) => {
                      setUserSearch(e.target.value);
                      setCurrentPage(prev => ({ ...prev, users: 0 }));
                    }}
                    className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                </div>
              </div>

              {users.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No users found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-slate-400 text-sm border-b border-slate-700">
                        <th className="pb-3">User</th>
                        <th className="pb-3">Email</th>
                        <th className="pb-3">Role</th>
                        <th className="pb-3">Plan</th>
                        <th className="pb-3">Joined</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.user_id} className="border-b border-slate-700/50">
                          <td className="py-4">
                            <div className="flex items-center space-x-3">
                              {u.picture ? (
                                <img src={u.picture} alt="" className="w-10 h-10 rounded-full object-cover" />
                              ) : (
                                <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center">
                                  <span className="text-lg font-bold text-slate-400">{u.name?.[0] || 'U'}</span>
                                </div>
                              )}
                              <span className="text-white font-medium">{u.name}</span>
                            </div>
                          </td>
                          <td className="py-4 text-slate-300">{u.email}</td>
                          <td className="py-4">
                            <Badge className={
                              u.role === 'admin' ? 'bg-red-500/20 text-red-400' : 'bg-slate-500/20 text-slate-400'
                            }>
                              {u.role}
                            </Badge>
                          </td>
                          <td className="py-4">
                            <Badge className={
                              u.subscription_plan === 'pro' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' :
                              u.subscription_plan === 'premium' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-500/20 text-slate-400'
                            }>
                              {u.subscription_plan}
                            </Badge>
                          </td>
                          <td className="py-4 text-slate-400 text-sm">
                            {new Date(u.created_at).toLocaleDateString()}
                          </td>
                          <td className="py-4">
                            <div className="flex items-center justify-end space-x-2">
                              {u.role !== 'admin' ? (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleUpdateUserRole(u.user_id, 'admin')}
                                  className="text-slate-400 hover:text-white"
                                  title="Make Admin"
                                >
                                  <UserCog className="w-4 h-4" />
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleUpdateUserRole(u.user_id, 'vendor')}
                                  className="text-red-400 hover:text-red-300"
                                  title="Remove Admin"
                                >
                                  <UserCog className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Pagination */}
                  {totals.users > ITEMS_PER_PAGE && (
                    <div className="flex items-center justify-between pt-4">
                      <p className="text-sm text-slate-400">
                        Showing {currentPage.users * ITEMS_PER_PAGE + 1} - {Math.min((currentPage.users + 1) * ITEMS_PER_PAGE, totals.users)} of {totals.users}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={currentPage.users === 0}
                          onClick={() => setCurrentPage(prev => ({ ...prev, users: prev.users - 1 }))}
                          className="border-slate-600"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={(currentPage.users + 1) * ITEMS_PER_PAGE >= totals.users}
                          onClick={() => setCurrentPage(prev => ({ ...prev, users: prev.users + 1 }))}
                          className="border-slate-600"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Activity Logs Tab */}
          <TabsContent value="logs">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <h3 className="text-lg font-semibold text-white mb-6">Activity Logs</h3>

              {logs.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No activity logs yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {logs.map((log) => (
                    <div key={log.log_id} className="flex items-start space-x-4 p-4 bg-slate-700/30 rounded-xl">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        log.action === 'delete_vendor' ? 'bg-red-500/20' :
                        log.action === 'toggle_verification' ? 'bg-green-500/20' :
                        log.action === 'update_role' ? 'bg-purple-500/20' : 'bg-blue-500/20'
                      }`}>
                        {log.action === 'delete_vendor' ? <Trash2 className="w-5 h-5 text-red-400" /> :
                         log.action === 'toggle_verification' ? <CheckCircle className="w-5 h-5 text-green-400" /> :
                         log.action === 'update_role' ? <UserCog className="w-5 h-5 text-purple-400" /> :
                         <Activity className="w-5 h-5 text-blue-400" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-white">
                          <span className="font-semibold capitalize">{log.action.replace(/_/g, ' ')}</span>
                          {' on '}
                          <span className="text-slate-300">{log.target_type}</span>
                        </p>
                        {log.details && (
                          <p className="text-sm text-slate-400 mt-1">
                            {JSON.stringify(log.details)}
                          </p>
                        )}
                        <p className="text-xs text-slate-500 mt-1">
                          {new Date(log.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <AdminSecuritySettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
