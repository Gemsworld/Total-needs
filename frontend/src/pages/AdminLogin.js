import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../App';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { Shield, Eye, EyeOff, Lock, Mail, Key } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function AdminLogin() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [requires2FA, setRequires2FA] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    if (requires2FA && !totpCode) {
      toast.error('Please enter your 2FA code');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${API}/auth/admin/login`,
        { 
          email, 
          password,
          totp_code: requires2FA ? totpCode : null
        },
        { withCredentials: true }
      );
      
      if (response.data.requires_2fa) {
        setRequires2FA(true);
        toast.info('Please enter your 2FA code');
      } else {
        setUser(response.data.user);
        toast.success('Welcome to Admin Dashboard!');
        navigate('/admin');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.response?.status === 401) {
        if (requires2FA) {
          toast.error('Invalid 2FA code');
        } else {
          toast.error('Invalid email or password');
        }
      } else {
        toast.error('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-red-500/20">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Admin Portal</h1>
          <p className="text-slate-400">Total Needs Administration</p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-700 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            {!requires2FA ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@totalneeds.ng"
                      className="pl-12 h-12 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 rounded-xl focus:border-red-500 focus:ring-red-500/20"
                      data-testid="admin-email-input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-300">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="pl-12 pr-12 h-12 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 rounded-xl focus:border-red-500 focus:ring-red-500/20"
                      data-testid="admin-password-input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-slate-700 rounded-xl flex items-center justify-center">
                    <Key className="w-8 h-8 text-orange-400" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">Two-Factor Authentication</h2>
                  <p className="text-slate-400 text-sm mt-2">Enter the code from your authenticator app</p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="totp" className="text-slate-300">6-Digit Code</Label>
                  <Input
                    id="totp"
                    type="text"
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    maxLength={6}
                    className="h-14 text-center text-2xl tracking-[0.5em] bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 rounded-xl focus:border-red-500 focus:ring-red-500/20"
                    data-testid="admin-totp-input"
                    autoFocus
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setRequires2FA(false);
                    setTotpCode('');
                  }}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  ← Back to login
                </button>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-red-500/20"
              data-testid="admin-login-button"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>{requires2FA ? 'Verifying...' : 'Signing in...'}</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5" />
                  <span>{requires2FA ? 'Verify Code' : 'Sign In to Admin'}</span>
                </div>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-700">
            <div className="text-center">
              <Link
                to="/admin/forgot-password"
                className="text-sm text-slate-400 hover:text-orange-400 transition-colors"
              >
                Forgot your password?
              </Link>
            </div>
          </div>
        </div>

        {/* Back to Main Site */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-slate-400 hover:text-white text-sm transition-colors"
          >
            ← Back to Total Needs
          </button>
        </div>
      </div>
    </div>
  );
}
