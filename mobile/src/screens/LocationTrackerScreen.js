// Location Tracker Screen - Safety Feature
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking,
  TextInput,
  ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import * as SecureStore from 'expo-secure-store';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES } from '../config';

const Icon = MaterialCommunityIcons;

export default function LocationTrackerScreen({ navigation, route }) {
  const { vendor } = route.params || {};
  const [isTracking, setIsTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', phone: '' });
  const [showSOS, setShowSOS] = useState(false);
  const watchId = useRef(null);

  useEffect(() => {
    loadEmergencyContacts();
    return () => {
      if (watchId.current) {
        Geolocation.clearWatch(watchId.current);
      }
    };
  }, []);

  const loadEmergencyContacts = async () => {
    try {
      const saved = await SecureStore.getItemAsync('emergencyContacts');
      if (saved) {
        setEmergencyContacts(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading contacts:', error);
    }
  };

  const saveEmergencyContacts = async (contacts) => {
    try {
      await SecureStore.setItemAsync('emergencyContacts', JSON.stringify(contacts));
      setEmergencyContacts(contacts);
    } catch (error) {
      console.error('Error saving contacts:', error);
    }
  };

  const addEmergencyContact = () => {
    if (!newContact.name || !newContact.phone) {
      Alert.alert('Error', 'Please enter both name and phone number');
      return;
    }
    const updated = [...emergencyContacts, { ...newContact, id: Date.now() }];
    saveEmergencyContacts(updated);
    setNewContact({ name: '', phone: '' });
  };

  const removeContact = (id) => {
    const updated = emergencyContacts.filter(c => c.id !== id);
    saveEmergencyContacts(updated);
  };

  const startTracking = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Please enable location permissions in settings.');
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      setCurrentLocation({
        lat: location.coords.latitude,
        lng: location.coords.longitude,
      });
      setIsTracking(true);

      // Start watching location
      watchId.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (loc) => {
          setCurrentLocation({
            lat: loc.coords.latitude,
            lng: loc.coords.longitude,
          });
        }
      );
    } catch (error) {
      console.error('Location error:', error);
      Alert.alert('Error', 'Unable to get location. Please enable GPS.');
    }
  };

  const stopTracking = () => {
    if (watchId.current) {
      watchId.current.remove();
      watchId.current = null;
    }
    setIsTracking(false);
  };

  const shareViaWhatsApp = () => {
    if (!currentLocation) {
      Alert.alert('Error', 'Location not available');
      return;
    }
    const mapsLink = `https://www.google.com/maps?q=${currentLocation.lat},${currentLocation.lng}`;
    const message = `I'm going to meet ${vendor?.business_name || vendor?.name || 'a vendor'}. Track my location here: ${mapsLink}`;
    Linking.openURL(`https://wa.me/?text=${encodeURIComponent(message)}`);
  };

  const triggerSOS = () => {
    const location = currentLocation 
      ? `https://www.google.com/maps?q=${currentLocation.lat},${currentLocation.lng}`
      : 'Location unavailable';
    
    const sosMessage = `🆘 EMERGENCY SOS 🆘

I need help! This is my current location:
📍 ${location}

I was meeting: ${vendor?.business_name || vendor?.name || 'Unknown vendor'}
Time: ${new Date().toLocaleString()}

Please check on me immediately!`;

    Linking.openURL(`https://wa.me/?text=${encodeURIComponent(sosMessage)}`);
  };

  const sendSOSToContact = (contact) => {
    if (!currentLocation) {
      Alert.alert('Error', 'Getting your location...');
      startTracking();
      return;
    }

    const mapsLink = `https://www.google.com/maps?q=${currentLocation.lat},${currentLocation.lng}`;
    const phoneNumber = contact.phone.replace(/\D/g, '');
    
    const message = `🆘 EMERGENCY from ${contact.name}!

I need help!
📍 My location: ${mapsLink}

Meeting: ${vendor?.business_name || vendor?.name || 'Unknown'}
Time: ${new Date().toLocaleString()}`;

    Linking.openURL(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Vendor Info */}
      <View style={styles.vendorInfo}>
        <Text style={styles.label}>Meeting with</Text>
        <Text style={styles.vendorName}>{vendor?.business_name || vendor?.name || 'Vendor'}</Text>
        <View style={styles.locationRow}>
          <Icon name="map-marker" size={16} color={COLORS.gray[500]} />
          <Text style={styles.address}>{vendor?.address || 'Nigeria'}</Text>
        </View>
      </View>

      {/* Tracking Status */}
      {isTracking ? (
        <View style={styles.trackingActive}>
          <View style={styles.trackingHeader}>
            <View style={styles.pulseDot} />
            <Text style={styles.trackingText}>Tracking Active</Text>
          </View>
          
          {currentLocation && (
            <Text style={styles.coordinates}>
              {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
            </Text>
          )}

          <TouchableOpacity style={styles.shareButton} onPress={shareViaWhatsApp}>
            <Icon name="whatsapp" size={20} color={COLORS.white} />
            <Text style={styles.shareButtonText}>Share Location via WhatsApp</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.stopButton} onPress={stopTracking}>
            <Text style={styles.stopButtonText}>Stop Tracking</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.startSection}>
          <View style={styles.safetyTip}>
            <Icon name="shield-alert" size={24} color={COLORS.gold} />
            <Text style={styles.safetyText}>
              Always share your live location with a trusted friend or family member when meeting someone new.
            </Text>
          </View>

          <TouchableOpacity style={styles.startButton} onPress={startTracking}>
            <Icon name="map-marker" size={24} color={COLORS.white} />
            <Text style={styles.startButtonText}>Start Tracking My Location</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* SOS Section */}
      <View style={styles.sosSection}>
        <TouchableOpacity 
          style={styles.sosToggle}
          onPress={() => setShowSOS(!showSOS)}
        >
          <Icon name="alert-circle" size={24} color={COLORS.destructive} />
          <Text style={styles.sosToggleText}>Emergency SOS Options</Text>
          <Icon 
            name={showSOS ? 'chevron-up' : 'chevron-down'} 
            size={24} 
            color={COLORS.gray[500]} 
          />
        </TouchableOpacity>

        {showSOS && (
          <View style={styles.sosContent}>
            <TouchableOpacity style={styles.sosButton} onPress={triggerSOS}>
              <Text style={styles.sosButtonText}>🆘 SEND SOS via WhatsApp</Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Emergency Contacts</Text>
            
            {emergencyContacts.map((contact) => (
              <View key={contact.id} style={styles.contactItem}>
                <View>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  <Text style={styles.contactPhone}>{contact.phone}</Text>
                </View>
                <View style={styles.contactActions}>
                  <TouchableOpacity 
                    style={styles.contactSOS}
                    onPress={() => sendSOSToContact(contact)}
                  >
                    <Text style={styles.contactSOSText}>SOS</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => removeContact(contact.id)}>
                    <Icon name="close" size={20} color={COLORS.gray[400]} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            <View style={styles.addContactForm}>
              <TextInput
                style={styles.input}
                placeholder="Name"
                value={newContact.name}
                onChangeText={(text) => setNewContact(prev => ({ ...prev, name: text }))}
              />
              <TextInput
                style={styles.input}
                placeholder="Phone (with country code)"
                value={newContact.phone}
                onChangeText={(text) => setNewContact(prev => ({ ...prev, phone: text }))}
                keyboardType="phone-pad"
              />
              <TouchableOpacity style={styles.addButton} onPress={addEmergencyContact}>
                <Text style={styles.addButtonText}>Add Contact</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  vendorInfo: {
    padding: SPACING.lg,
    backgroundColor: COLORS.gray[50],
    margin: SPACING.md,
    borderRadius: 12,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
  },
  vendorName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.gray[800],
    marginTop: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  address: {
    marginLeft: 4,
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
  },
  trackingActive: {
    padding: SPACING.lg,
    margin: SPACING.md,
    backgroundColor: '#D1FAE5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  trackingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  pulseDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.success,
    marginRight: SPACING.sm,
  },
  trackingText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.success,
  },
  coordinates: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[600],
    marginBottom: SPACING.md,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.success,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.sm,
  },
  shareButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: SPACING.sm,
  },
  stopButton: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.destructive,
    borderRadius: 12,
  },
  stopButtonText: {
    color: COLORS.white,
    fontWeight: '600',
  },
  startSection: {
    padding: SPACING.lg,
  },
  safetyTip: {
    flexDirection: 'row',
    padding: SPACING.md,
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    marginBottom: SPACING.lg,
  },
  safetyText: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.sm,
    color: '#92400E',
    lineHeight: 20,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: 12,
  },
  startButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: FONT_SIZES.lg,
    marginLeft: SPACING.sm,
  },
  sosSection: {
    margin: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.destructive + '30',
    borderRadius: 12,
    overflow: 'hidden',
  },
  sosToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.destructive + '10',
  },
  sosToggleText: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.destructive,
  },
  sosContent: {
    padding: SPACING.md,
  },
  sosButton: {
    backgroundColor: COLORS.destructive,
    paddingVertical: SPACING.lg,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  sosButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZES.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.gray[800],
    marginBottom: SPACING.sm,
  },
  contactItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.gray[50],
    borderRadius: 8,
    marginBottom: SPACING.sm,
  },
  contactName: {
    fontSize: FONT_SIZES.base,
    fontWeight: '500',
    color: COLORS.gray[800],
  },
  contactPhone: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[500],
  },
  contactActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  contactSOS: {
    backgroundColor: COLORS.destructive,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 6,
  },
  contactSOSText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZES.sm,
  },
  addContactForm: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
  },
  input: {
    backgroundColor: COLORS.gray[50],
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.sm,
    fontSize: FONT_SIZES.base,
  },
  addButton: {
    backgroundColor: COLORS.gray[200],
    paddingVertical: SPACING.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    fontWeight: '600',
    color: COLORS.gray[700],
  },
});
