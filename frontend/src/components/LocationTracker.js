import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MapPin, Shield, X, Share2, AlertTriangle, CheckCircle, Phone, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function LocationTracker({ vendorName, vendorAddress, onClose }) {
  const [isTracking, setIsTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [trackingHistory, setTrackingHistory] = useState([]);
  const [shareLink, setShareLink] = useState('');
  const [error, setError] = useState(null);
  const [showSOS, setShowSOS] = useState(false);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', phone: '' });
  const watchIdRef = useRef(null);

  useEffect(() => {
    // Load saved emergency contacts from localStorage
    const savedContacts = localStorage.getItem('emergencyContacts');
    if (savedContacts) {
      setEmergencyContacts(JSON.parse(savedContacts));
    }
    
    return () => {
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  const saveEmergencyContacts = (contacts) => {
    localStorage.setItem('emergencyContacts', JSON.stringify(contacts));
    setEmergencyContacts(contacts);
  };

  const addEmergencyContact = () => {
    if (!newContact.name || !newContact.phone) {
      toast.error('Please enter both name and phone number');
      return;
    }
    const updatedContacts = [...emergencyContacts, { ...newContact, id: Date.now() }];
    saveEmergencyContacts(updatedContacts);
    setNewContact({ name: '', phone: '' });
    toast.success('Emergency contact added');
  };

  const removeEmergencyContact = (id) => {
    const updatedContacts = emergencyContacts.filter(c => c.id !== id);
    saveEmergencyContacts(updatedContacts);
    toast.success('Contact removed');
  };

  const startTracking = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      toast.error('Geolocation not supported');
      return;
    }

    setIsTracking(true);
    setError(null);

    // Generate unique tracking session ID
    const sessionId = `track_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const trackingUrl = `${window.location.origin}/track/${sessionId}`;
    setShareLink(trackingUrl);

    // Start watching position
    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const locationData = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date().toISOString()
        };
        
        setCurrentLocation(locationData);
        setTrackingHistory(prev => [...prev, locationData]);
        
        console.log('Location update:', locationData);
      },
      (err) => {
        setError(`Error: ${err.message}`);
        toast.error('Unable to track location');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 5000
      }
    );

    toast.success('Location tracking started');
  };

  const stopTracking = () => {
    if (watchIdRef.current) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTracking(false);
    toast.info('Location tracking stopped');
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareLink);
    toast.success('Tracking link copied! Share with trusted contacts.');
  };

  const shareViaWhatsApp = () => {
    const message = `I'm going to meet ${vendorName} at ${vendorAddress}. Track my location here: ${shareLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Emergency SOS - Share live location via WhatsApp
  const triggerSOS = () => {
    if (!currentLocation) {
      // Get current location first
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          sendSOSMessage(lat, lng);
        },
        (err) => {
          toast.error('Unable to get location for SOS');
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      sendSOSMessage(currentLocation.lat, currentLocation.lng);
    }
  };

  const sendSOSMessage = (lat, lng) => {
    // Create Google Maps link with exact location
    const mapsLink = `https://www.google.com/maps?q=${lat},${lng}`;
    
    // Create emergency message
    const sosMessage = `🆘 EMERGENCY SOS 🆘

I need help! This is my current location:
📍 ${mapsLink}

I was meeting: ${vendorName}
At: ${vendorAddress}

Time: ${new Date().toLocaleString()}

Please check on me immediately!`;

    // Open WhatsApp with the emergency message
    window.open(`https://wa.me/?text=${encodeURIComponent(sosMessage)}`, '_blank');
    
    toast.success('SOS message opened in WhatsApp - Send it to your emergency contacts!');
  };

  // Quick SOS to specific contact
  const sendSOSToContact = (contact) => {
    if (!currentLocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          sendSOSToPhone(contact, lat, lng);
        },
        () => {
          toast.error('Unable to get location');
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      sendSOSToPhone(contact, currentLocation.lat, currentLocation.lng);
    }
  };

  const sendSOSToPhone = (contact, lat, lng) => {
    const mapsLink = `https://www.google.com/maps?q=${lat},${lng}`;
    const phoneNumber = contact.phone.replace(/\D/g, ''); // Remove non-digits
    
    const message = `🆘 EMERGENCY from your contact!

${contact.name}, I need help! 
📍 My location: ${mapsLink}

Meeting: ${vendorName} at ${vendorAddress}
Time: ${new Date().toLocaleString()}`;

    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            data-testid="close-tracker"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Safety Tracking</h3>
              <p className="text-sm text-white/80">Share your live location</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Vendor Info */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-muted-foreground mb-1">Meeting with</p>
            <p className="font-semibold text-lg">{vendorName}</p>
            <div className="flex items-start mt-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" />
              <span>{vendorAddress}</span>
            </div>
          </div>

          {/* Tracking Status */}
          {isTracking ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-medium text-green-700">Tracking Active</span>
                </div>
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>

              {currentLocation && (
                <div className="text-sm text-muted-foreground">
                  <p>Last update: {new Date(currentLocation.timestamp).toLocaleTimeString()}</p>
                  <p>Accuracy: ±{Math.round(currentLocation.accuracy)}m</p>
                </div>
              )}

              {/* Share Options */}
              <div className="space-y-3">
                <p className="text-sm font-medium">Share tracking link with trusted contacts:</p>
                <div className="flex gap-2">
                  <Button
                    onClick={copyShareLink}
                    variant="outline"
                    className="flex-1"
                    size="sm"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Copy Link
                  </Button>
                  <Button
                    onClick={shareViaWhatsApp}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    size="sm"
                  >
                    Share via WhatsApp
                  </Button>
                </div>
              </div>

              {/* Emergency SOS Button */}
              <div className="pt-4 border-t">
                <Button
                  onClick={() => setShowSOS(!showSOS)}
                  variant="outline"
                  className="w-full border-red-300 text-red-600 hover:bg-red-50"
                >
                  <AlertCircle className="w-5 h-5 mr-2" />
                  Emergency SOS Options
                </Button>
              </div>

              {showSOS && (
                <div className="space-y-4 p-4 bg-red-50 rounded-xl border border-red-200">
                  <h4 className="font-semibold text-red-800 flex items-center">
                    <AlertCircle className="w-5 h-5 mr-2" />
                    Emergency SOS
                  </h4>
                  
                  {/* Quick SOS Button */}
                  <Button
                    onClick={triggerSOS}
                    className="w-full h-14 bg-red-600 hover:bg-red-700 text-white font-bold"
                    data-testid="sos-btn"
                  >
                    🆘 SEND SOS (Share Location via WhatsApp)
                  </Button>

                  {/* Emergency Contacts */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-red-800">Quick SOS to saved contacts:</p>
                    {emergencyContacts.length > 0 ? (
                      <div className="space-y-2">
                        {emergencyContacts.map((contact) => (
                          <div key={contact.id} className="flex items-center justify-between bg-white p-3 rounded-lg">
                            <div>
                              <p className="font-medium text-sm">{contact.name}</p>
                              <p className="text-xs text-gray-500">{contact.phone}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                size="sm"
                                onClick={() => sendSOSToContact(contact)}
                                className="bg-red-600 hover:bg-red-700 h-8"
                              >
                                SOS
                              </Button>
                              <button
                                onClick={() => removeEmergencyContact(contact.id)}
                                className="text-gray-400 hover:text-red-500"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-red-600">No emergency contacts saved</p>
                    )}
                  </div>

                  {/* Add Emergency Contact */}
                  <div className="space-y-2 pt-2 border-t border-red-200">
                    <p className="text-sm font-medium text-red-800">Add Emergency Contact:</p>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Name"
                        value={newContact.name}
                        onChange={(e) => setNewContact(prev => ({ ...prev, name: e.target.value }))}
                        className="flex-1 h-9 text-sm"
                      />
                      <Input
                        placeholder="Phone (with country code)"
                        value={newContact.phone}
                        onChange={(e) => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
                        className="flex-1 h-9 text-sm"
                      />
                    </div>
                    <Button
                      onClick={addEmergencyContact}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      Add Contact
                    </Button>
                  </div>
                </div>
              )}

              <Button
                onClick={stopTracking}
                variant="destructive"
                className="w-full"
              >
                Stop Tracking
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-yellow-800">Safety Tip</p>
                  <p className="text-yellow-700">
                    Always share your live location with a trusted friend or family member when meeting someone new.
                  </p>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}

              <Button
                onClick={startTracking}
                className="w-full h-14 bg-primary hover:bg-primary/90"
                data-testid="start-tracking-btn"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Start Tracking My Location
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Your location will be tracked until you stop it manually. 
                Only share the tracking link with people you trust.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
