// User Dashboard Screen
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES } from '../config';
import { userAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const Icon = MaterialCommunityIcons;

export default function UserDashboardScreen({ navigation }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [summaryRes, favsRes, bookingsRes, requestsRes] = await Promise.all([
        userAPI.getDashboardSummary(),
        userAPI.getFavorites(),
        userAPI.getBookings(),
        userAPI.getServiceRequests(),
      ]);

      setDashboardData(summaryRes.data);
      setFavorites(favsRes.data.favorites || []);
      setBookings(bookingsRes.data.bookings || []);
      setRequests(requestsRes.data.requests || []);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return { bg: '#FEF3C7', text: '#92400E' };
      case 'confirmed': case 'accepted': return { bg: '#D1FAE5', text: '#065F46' };
      case 'completed': return { bg: '#DBEAFE', text: '#1E40AF' };
      case 'cancelled': return { bg: '#FEE2E2', text: '#991B1B' };
      default: return { bg: COLORS.gray[100], text: COLORS.gray[600] };
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'view-dashboard' },
    { id: 'favorites', label: 'Saved', icon: 'heart' },
    { id: 'bookings', label: 'Bookings', icon: 'calendar' },
    { id: 'requests', label: 'Requests', icon: 'file-document' },
  ];

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.userName}>{user?.name?.split(' ')[0] || 'User'}!</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.activeTab]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Icon 
                name={tab.icon} 
                size={20} 
                color={activeTab === tab.id ? COLORS.primary : COLORS.gray[500]} 
              />
              <Text style={[
                styles.tabLabel, 
                activeTab === tab.id && styles.activeTabLabel
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* Overview Tab */}
        {activeTab === 'overview' && dashboardData && (
          <View>
            {/* Stats Grid */}
            <View style={styles.statsGrid}>
              {[
                { label: 'Saved Vendors', value: dashboardData.summary?.favorites || 0, icon: 'heart', color: COLORS.destructive },
                { label: 'Bookings', value: dashboardData.summary?.bookings || 0, icon: 'calendar', color: COLORS.success },
                { label: 'Requests', value: dashboardData.summary?.service_requests || 0, icon: 'file-document', color: COLORS.primary },
                { label: 'Chats', value: dashboardData.summary?.conversations || 0, icon: 'chat', color: COLORS.gold },
              ].map((stat, index) => (
                <View key={index} style={styles.statCard}>
                  <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                    <Icon name={stat.icon} size={24} color={stat.color} />
                  </View>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            {/* Quick Actions */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Quick Actions</Text>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => navigation.navigate('Home', { screen: 'Search' })}
              >
                <Icon name="magnify" size={24} color={COLORS.white} />
                <Text style={styles.actionButtonText}>Find Services</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <View>
            {favorites.length > 0 ? (
              favorites.map((fav, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.listItem}
                  onPress={() => navigation.navigate('VendorDetail', { vendorId: fav.vendor_id })}
                >
                  <View style={styles.listItemIcon}>
                    <Icon name="store" size={24} color={COLORS.primary} />
                  </View>
                  <View style={styles.listItemContent}>
                    <Text style={styles.listItemTitle}>{fav.vendor_name}</Text>
                    <Text style={styles.listItemSubtitle}>{fav.vendor_category}</Text>
                  </View>
                  <Icon name="chevron-right" size={24} color={COLORS.gray[400]} />
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Icon name="heart-outline" size={48} color={COLORS.gray[300]} />
                <Text style={styles.emptyText}>No saved vendors yet</Text>
              </View>
            )}
          </View>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <View>
            {bookings.length > 0 ? (
              bookings.map((booking, index) => {
                const statusColors = getStatusColor(booking.status);
                return (
                  <View key={index} style={styles.listItem}>
                    <View style={styles.listItemContent}>
                      <Text style={styles.listItemTitle}>{booking.vendor_name}</Text>
                      <Text style={styles.listItemSubtitle}>
                        {booking.date} at {booking.time}
                      </Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                      <Text style={[styles.statusText, { color: statusColors.text }]}>
                        {booking.status}
                      </Text>
                    </View>
                  </View>
                );
              })
            ) : (
              <View style={styles.emptyState}>
                <Icon name="calendar-blank" size={48} color={COLORS.gray[300]} />
                <Text style={styles.emptyText}>No bookings yet</Text>
              </View>
            )}
          </View>
        )}

        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <View>
            {requests.length > 0 ? (
              requests.map((request, index) => {
                const statusColors = getStatusColor(request.status);
                return (
                  <View key={index} style={styles.listItem}>
                    <View style={styles.listItemContent}>
                      <Text style={styles.listItemTitle}>{request.vendor_name}</Text>
                      <Text style={styles.listItemSubtitle}>{request.service_type}</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                      <Text style={[styles.statusText, { color: statusColors.text }]}>
                        {request.status}
                      </Text>
                    </View>
                  </View>
                );
              })
            ) : (
              <View style={styles.emptyState}>
                <Icon name="file-document-outline" size={48} color={COLORS.gray[300]} />
                <Text style={styles.emptyText}>No service requests yet</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray[50],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
  },
  greeting: {
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[500],
  },
  userName: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  tabsContainer: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    marginHorizontal: SPACING.xs,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: COLORS.primary + '10',
  },
  tabLabel: {
    marginLeft: SPACING.xs,
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
  },
  activeTabLabel: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: 16,
    alignItems: 'center',
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  statValue: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.gray[800],
  },
  statLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
  },
  section: {
    marginTop: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: SPACING.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: 12,
  },
  actionButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.base,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
  },
  listItemIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  listItemContent: {
    flex: 1,
  },
  listItemTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.gray[800],
  },
  listItemSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 12,
  },
  statusText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING['2xl'],
  },
  emptyText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.base,
    color: COLORS.gray[400],
  },
});
