import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../App';
import { toast } from 'sonner';
import Logo from '../components/Logo';
import { CheckCircle, Users, TrendingUp, Star } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function AuthCallback() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const hasProcessed = useRef(false);

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const processAuth = async () => {
      const hash = window.location.hash;
      const params = new URLSearchParams(hash.substring(1));
      const sessionId = params.get('session_id');

      if (!sessionId) {
        toast.error('Authentication failed');
        navigate('/');
        return;
      }

      try {
        const response = await axios.post(
          `${API}/auth/session`,
          { session_id: sessionId },
          { withCredentials: true }
        );

        setUser(response.data.user);
        toast.success('Welcome to Total Needs!');
        navigate('/dashboard', { state: { user: response.data.user } });
      } catch (error) {
        console.error('Auth error:', error);
        toast.error('Authentication failed');
        navigate('/');
      }
    };

    processAuth();
  }, [navigate, setUser]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-blue-700 to-blue-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.08),transparent_50%)]"></div>
      
      <div className="relative max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <Logo size="large" />
            </div>
            <h1 className="text-2xl md:text-3xl font-heading font-bold mb-2">
              Welcome to Total Needs
            </h1>
            <p className="text-muted-foreground">
              Completing your authentication...
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary/20 border-t-primary"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary/20"></div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-primary/5 rounded-xl">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-800">Verified Professionals</p>
                <p className="text-xs text-muted-foreground">Connect with trusted vendors</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-success/5 rounded-xl">
              <Users className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-800">Growing Community</p>
                <p className="text-xs text-muted-foreground">Join 5000+ active vendors</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-destructive/5 rounded-xl">
              <TrendingUp className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-800">Grow Your Business</p>
                <p className="text-xs text-muted-foreground">Average 300% growth rate</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center mt-6 text-sm text-white/80">
          Securing your connection...
        </p>
      </div>
    </div>
  );
}
