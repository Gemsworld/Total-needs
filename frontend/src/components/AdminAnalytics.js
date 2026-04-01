import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import {
  TrendingUp, TrendingDown, Users, Store, DollarSign, MapPin,
  BarChart3, PieChart, Activity, Calendar, Star, MessageCircle,
  Loader2, RefreshCw
} from 'lucide-react';
import { Button } from './ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// Simple chart components
const BarChart = ({ data, height = 200, color = '#2563eb' }) => {
  if (!data || data.length === 0) return null;
  const maxValue = Math.max(...data.map(d => d.count), 1);
  
  return (
    <div className="flex items-end justify-between gap-1" style={{ height }}>
      {data.map((item, index) => (
        <div key={index} className="flex-1 flex flex-col items-center group">
          <div 
            className="w-full rounded-t transition-all duration-300 hover:opacity-80"
            style={{
              height: `${(item.count / maxValue) * 100}%`,
              minHeight: item.count > 0 ? '4px' : '0',
              backgroundColor: color,
            }}
          />
          <span className="text-xs text-gray-400 mt-1 hidden group-hover:block absolute -bottom-6">
            {item.date?.split('-').slice(1).join('/')}
          </span>
        </div>
      ))}
    </div>
  );
};

const DonutChart = ({ data, size = 120 }) => {
  if (!data || data.length === 0) return null;
  
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let cumulativePercentage = 0;
  const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];
  
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 36 36" className="transform -rotate-90">
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const strokeDasharray = `${percentage} ${100 - percentage}`;
          const strokeDashoffset = -cumulativePercentage;
          cumulativePercentage += percentage;
          
          return (
            <circle
              key={index}
              cx="18"
              cy="18"
              r="15.9"
              fill="transparent"
              stroke={colors[index % colors.length]}
              strokeWidth="3"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold">{total}</span>
      </div>
    </div>
  );
};

export default function AdminAnalytics() {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState(null);
  const [growth, setGrowth] = useState(null);
  const [categories, setCategories] = useState(null);
  const [geographic, setGeographic] = useState(null);
  const [engagement, setEngagement] = useState(null);
  const [revenue, setRevenue] = useState(null);
  const [period, setPeriod] = useState(30);

  useEffect(() => {
    fetchAllAnalytics();
  }, [period]);

  const fetchAllAnalytics = async () => {
    setLoading(true);
    try {
      const [overviewRes, growthRes, categoriesRes, geoRes, engagementRes, revenueRes] = await Promise.all([
        axios.get(`${API}/admin/analytics/overview`, { withCredentials: true }),
        axios.get(`${API}/admin/analytics/growth?days=${period}`, { withCredentials: true }),
        axios.get(`${API}/admin/analytics/categories`, { withCredentials: true }),
        axios.get(`${API}/admin/analytics/geographic`, { withCredentials: true }),
        axios.get(`${API}/admin/analytics/engagement?days=${period}`, { withCredentials: true }),
        axios.get(`${API}/admin/analytics/revenue`, { withCredentials: true }),
      ]);

      setOverview(overviewRes.data);
      setGrowth(growthRes.data);
      setCategories(categoriesRes.data);
      setGeographic(geoRes.data);
      setEngagement(engagementRes.data);
      setRevenue(revenueRes.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Comprehensive business insights</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(Number(e.target.value))}
            className="px-3 py-2 border rounded-lg text-sm"
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>
          <Button onClick={fetchAllAnalytics} variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      {overview && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold">{overview.users?.total || 0}</p>
            <p className="text-sm text-muted-foreground">Total Users</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Store className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                {overview.vendors?.verification_rate}% verified
              </span>
            </div>
            <p className="text-3xl font-bold">{overview.vendors?.total || 0}</p>
            <p className="text-sm text-muted-foreground">Total Vendors</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <p className="text-3xl font-bold">{formatCurrency(overview.revenue?.monthly_estimate || 0)}</p>
            <p className="text-sm text-muted-foreground">Monthly Revenue</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl font-bold">{overview.engagement?.total_bookings || 0}</p>
            <p className="text-sm text-muted-foreground">Total Bookings</p>
          </div>
        </div>
      )}

      {/* Growth Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth */}
        {growth && (
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">User Growth</h3>
                <p className="text-sm text-muted-foreground">
                  {growth.user_growth?.total_new || 0} new users in {period} days
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">
                  +{growth.user_growth?.average_per_day || 0}
                </p>
                <p className="text-xs text-muted-foreground">avg/day</p>
              </div>
            </div>
            <div className="relative">
              <BarChart data={growth.user_growth?.data} color="#3b82f6" />
            </div>
          </div>
        )}

        {/* Vendor Growth */}
        {growth && (
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Vendor Growth</h3>
                <p className="text-sm text-muted-foreground">
                  {growth.vendor_growth?.total_new || 0} new vendors in {period} days
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">
                  +{growth.vendor_growth?.average_per_day || 0}
                </p>
                <p className="text-xs text-muted-foreground">avg/day</p>
              </div>
            </div>
            <div className="relative">
              <BarChart data={growth.vendor_growth?.data} color="#22c55e" />
            </div>
          </div>
        )}
      </div>

      {/* Revenue & Subscriptions */}
      {revenue && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-semibold mb-4">Revenue Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Monthly Total</span>
                <span className="text-xl font-bold">{formatCurrency(revenue.monthly?.total || 0)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Premium Revenue</span>
                <span className="font-medium">{formatCurrency(revenue.monthly?.premium || 0)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Pro Revenue</span>
                <span className="font-medium">{formatCurrency(revenue.monthly?.pro || 0)}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Annual Projection</span>
                  <span className="text-lg font-bold text-green-600">
                    {formatCurrency(revenue.annual_projected || 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Subscription Breakdown */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="font-semibold mb-4">Subscription Distribution</h3>
            <div className="flex items-center justify-center mb-4">
              <DonutChart 
                data={[
                  { name: 'Free', value: revenue.subscriptions?.free || 0 },
                  { name: 'Premium', value: revenue.subscriptions?.premium || 0 },
                  { name: 'Pro', value: revenue.subscriptions?.pro || 0 },
                ]}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
                  <span>Free</span>
                </div>
                <span className="font-medium">{revenue.subscriptions?.free || 0}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
                  <span>Premium (₦5,000)</span>
                </div>
                <span className="font-medium">{revenue.subscriptions?.premium || 0}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2" />
                  <span>Pro (₦15,000)</span>
                </div>
                <span className="font-medium">{revenue.subscriptions?.pro || 0}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-muted-foreground">
                Conversion Rate: <span className="font-bold text-primary">{revenue.subscriptions?.paid_percentage || 0}%</span>
              </p>
            </div>
          </div>

          {/* Engagement Stats */}
          {engagement && (
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-semibold mb-4">Engagement Metrics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-blue-500 mr-2" />
                    <span>Bookings</span>
                  </div>
                  <span className="text-xl font-bold">{engagement.bookings?.total || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-500 mr-2" />
                    <span>Reviews</span>
                  </div>
                  <span className="text-xl font-bold">{engagement.reviews?.total || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MessageCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span>Service Requests</span>
                  </div>
                  <span className="text-xl font-bold">{engagement.service_requests?.total || 0}</span>
                </div>
              </div>
              
              {/* Booking Status */}
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm font-medium mb-2">Booking Status</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-yellow-50 p-2 rounded">
                    <p className="text-yellow-700">Pending</p>
                    <p className="font-bold">{engagement.bookings?.status_breakdown?.pending || 0}</p>
                  </div>
                  <div className="bg-green-50 p-2 rounded">
                    <p className="text-green-700">Completed</p>
                    <p className="font-bold">{engagement.bookings?.status_breakdown?.completed || 0}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Categories & Geographic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Categories */}
        {categories && (
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Popular Categories</h3>
              <span className="text-sm text-muted-foreground">{categories.total_categories} categories</span>
            </div>
            <div className="space-y-3">
              {categories.categories?.slice(0, 8).map((cat, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{cat.name}</span>
                      <span className="text-sm text-muted-foreground">{cat.count} vendors</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${cat.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Geographic Distribution */}
        {geographic && (
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Geographic Distribution</h3>
              <span className="text-sm text-muted-foreground">{geographic.total_locations} locations</span>
            </div>
            <div className="space-y-3">
              {geographic.distribution?.slice(0, 8).map((loc, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 text-red-500 mr-2" />
                        <span className="text-sm font-medium">{loc.city}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{loc.vendor_count} vendors</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${loc.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
