import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { MapPin, Shield, X, Share2, AlertTriangle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function LocationTracker({ vendorName, vendorAddress, onClose }) {
  const [isTracking, setIsTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [trackingHistory, setTrackingHistory] = useState([]);
  const [shareLink, setShareLink] = useState('');
  const [error, setError] = useState(null);
  const watchIdRef = useRef(null);

  useEffect(() => {
    return () => {
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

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
        
        // In production, you would send this to the backend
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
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
