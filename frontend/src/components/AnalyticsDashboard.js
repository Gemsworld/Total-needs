import React from 'react';
import { 
  TrendingUp, Eye, MessageCircle, Star, Users, 
  Calendar, DollarSign, Clock, Phone, MapPin
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const viewsData = [
  { name: 'Mon', views: 45 },
  { name: 'Tue', views: 52 },
  { name: 'Wed', views: 48 },
  { name: 'Thu', views: 61 },
  { name: 'Fri', views: 55 },
  { name: 'Sat', views: 72 },
  { name: 'Sun', views: 68 }
];

const inquiriesData = [
  { name: 'Mon', inquiries: 12 },
  { name: 'Tue', inquiries: 15 },
  { name: 'Wed', inquiries: 10 },
  { name: 'Thu', inquiries: 18 },
  { name: 'Fri', inquiries: 14 },
  { name: 'Sat', inquiries: 22 },
  { name: 'Sun', inquiries: 20 }
];

const categoryData = [
  { name: 'WhatsApp', value: 45, color: '#008753' },
  { name: 'In-App Chat', value: 35, color: '#0047AB' },
  { name: 'Phone Calls', value: 20, color: '#E63946' }
];

export default function AnalyticsDashboard({ vendor }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold mb-2">Business Analytics</h2>
        <p className="text-muted-foreground">Track your performance and grow your business</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Eye className="w-8 h-8" />
            <TrendingUp className="w-5 h-5 opacity-70" />
          </div>
          <div className="text-3xl font-bold mb-1">324</div>
          <div className="text-sm opacity-90">Profile Views</div>
          <div className="text-xs mt-2 opacity-70">+12% from last week</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <MessageCircle className="w-8 h-8" />
            <TrendingUp className="w-5 h-5 opacity-70" />
          </div>
          <div className="text-3xl font-bold mb-1">89</div>
          <div className="text-sm opacity-90">Total Inquiries</div>
          <div className="text-xs mt-2 opacity-70">+23% from last week</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8" />
            <TrendingUp className="w-5 h-5 opacity-70" />
          </div>
          <div className="text-3xl font-bold mb-1">45</div>
          <div className="text-sm opacity-90">Repeat Customers</div>
          <div className="text-xs mt-2 opacity-70">+8% from last month</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Star className="w-8 h-8" />
            <span className="text-2xl font-bold">{vendor?.rating?.toFixed(1) || '0.0'}</span>
          </div>
          <div className="text-3xl font-bold mb-1">{vendor?.review_count || 0}</div>
          <div className="text-sm opacity-90">Total Reviews</div>
          <div className="text-xs mt-2 opacity-70">Average {vendor?.rating?.toFixed(1) || '0.0'}★</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-4">Profile Views (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={viewsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Line type="monotone" dataKey="views" stroke="#0047AB" strokeWidth={3} dot={{ fill: '#0047AB', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-4">Inquiries (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={inquiriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Bar dataKey="inquiries" fill="#008753" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-4">Contact Methods</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span>{item.name}</span>
                </div>
                <span className="font-semibold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { icon: Eye, text: 'Profile viewed by Chidi O.', time: '2 hours ago', color: 'text-blue-500' },
              { icon: MessageCircle, text: 'New message from Amina B.', time: '4 hours ago', color: 'text-green-500' },
              { icon: Star, text: 'New 5-star review received', time: '1 day ago', color: 'text-yellow-500' },
              { icon: Phone, text: 'Phone contact from Lagos area', time: '1 day ago', color: 'text-purple-500' },
              { icon: Users, text: 'Profile saved to favorites', time: '2 days ago', color: 'text-orange-500' }
            ].map((activity, i) => {
              const Icon = activity.icon;
              return (
                <div key={i} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-xl">
                  <div className={`w-10 h-10 rounded-lg bg-white flex items-center justify-center ${activity.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
