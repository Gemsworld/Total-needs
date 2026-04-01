import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../App';
import { Button } from './ui/button';
import { User, LogOut, Shield, LayoutDashboard, Briefcase } from 'lucide-react';
import { LogoWithText } from './Logo';
import LanguageSelector from './LanguageSelector';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      checkAdminStatus();
    }
  }, [user]);

  const checkAdminStatus = async () => {
    try {
      const response = await axios.get(`${API}/admin/check`, { withCredentials: true });
      setIsAdmin(response.data.is_admin);
    } catch {
      setIsAdmin(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setIsAdmin(false);
    navigate('/');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/">
            <LogoWithText />
          </Link>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <LanguageSelector variant="minimal" />
            
            {user ? (
              <>
                {isAdmin && (
                  <Link to="/admin">
                    <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-red-600 hover:text-red-700">
                      <Shield className="w-4 h-4" />
                      <span className="hidden sm:inline">Admin</span>
                    </Button>
                  </Link>
                )}
                <Link to="/my-dashboard">
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="hidden sm:inline">My Dashboard</span>
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <Briefcase className="w-4 h-4" />
                    <span className="hidden sm:inline">Vendor</span>
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="flex items-center space-x-2">
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </>
            ) : (
              <Button onClick={handleLogin} className="bg-primary hover:bg-primary/90 text-white">
                Vendor Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}