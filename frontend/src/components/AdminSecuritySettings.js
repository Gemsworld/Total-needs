import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { Shield, Key, Smartphone, Lock, Eye, EyeOff, CheckCircle, AlertTriangle, Copy } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function AdminSecuritySettings() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [hasBackupCodes, setHasBackupCodes] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // 2FA Setup State
  const [setupMode, setSetupMode] = useState(null); // 'enable' | 'disable' | null
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const [secret, setSecret] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [backupCodes, setBackupCodes] = useState([]);
  const [setupStep, setSetupStep] = useState(1);
  const [processing, setProcessing] = useState(false);

  // Password Change State
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    fetchSecurityStatus();
  }, []);

  const fetchSecurityStatus = async () => {
    try {
      const response = await axios.get(`${API}/auth/admin/2fa/status`, { withCredentials: true });
      setTwoFactorEnabled(response.data.two_factor_enabled);
      setHasBackupCodes(response.data.has_backup_codes);
    } catch (error) {
      console.error('Error fetching 2FA status:', error);
    } finally {
      setLoading(false);
    }
  };

  const startEnable2FA = () => {
    setSetupMode('enable');
    setSetupStep(1);
    setPassword('');
    setQrCode('');
    setSecret('');
    setTotpCode('');
    setBackupCodes([]);
  };

  const startDisable2FA = () => {
    setSetupMode('disable');
    setPassword('');
  };

  const cancelSetup = () => {
    setSetupMode(null);
    setSetupStep(1);
    setPassword('');
    setQrCode('');
    setSecret('');
    setTotpCode('');
    setBackupCodes([]);
  };

  const handleSetup2FA = async () => {
    if (!password) {
      toast.error('Please enter your password');
      return;
    }

    setProcessing(true);
    try {
      const response = await axios.post(
        `${API}/auth/admin/2fa/setup`,
        { password },
        { withCredentials: true }
      );
      setQrCode(response.data.qr_code);
      setSecret(response.data.secret);
      setSetupStep(2);
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Invalid password');
      } else {
        toast.error('Failed to setup 2FA');
      }
    } finally {
      setProcessing(false);
    }
  };

  const handleVerify2FA = async () => {
    if (!totpCode || totpCode.length !== 6) {
      toast.error('Please enter a valid 6-digit code');
      return;
    }

    setProcessing(true);
    try {
      const response = await axios.post(
        `${API}/auth/admin/2fa/verify`,
        { totp_code: totpCode },
        { withCredentials: true }
      );
      setBackupCodes(response.data.backup_codes);
      setSetupStep(3);
      setTwoFactorEnabled(true);
      setHasBackupCodes(true);
      toast.success('2FA enabled successfully!');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Invalid code');
    } finally {
      setProcessing(false);
    }
  };

  const handleDisable2FA = async () => {
    if (!password) {
      toast.error('Please enter your password');
      return;
    }

    setProcessing(true);
    try {
      await axios.post(
        `${API}/auth/admin/2fa/disable`,
        { password },
        { withCredentials: true }
      );
      setTwoFactorEnabled(false);
      setHasBackupCodes(false);
      setSetupMode(null);
      toast.success('2FA disabled');
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Invalid password');
      } else {
        toast.error('Failed to disable 2FA');
      }
    } finally {
      setProcessing(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setProcessing(true);
    try {
      await axios.put(
        `${API}/auth/admin/change-password`,
        { current_password: currentPassword, new_password: newPassword },
        { withCredentials: true }
      );
      toast.success('Password changed successfully');
      setShowPasswordChange(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Current password is incorrect');
      } else {
        toast.error('Failed to change password');
      }
    } finally {
      setProcessing(false);
    }
  };

  const copySecret = () => {
    navigator.clipboard.writeText(secret);
    toast.success('Secret copied to clipboard');
  };

  const copyBackupCodes = () => {
    navigator.clipboard.writeText(backupCodes.join('\n'));
    toast.success('Backup codes copied to clipboard');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Two-Factor Authentication */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Two-Factor Authentication</h3>
              <p className="text-sm text-slate-400">
                Add an extra layer of security to your account
              </p>
            </div>
          </div>
          {!setupMode && (
            <div className="flex items-center space-x-2">
              {twoFactorEnabled ? (
                <>
                  <span className="flex items-center text-sm text-green-400">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Enabled
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={startDisable2FA}
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                  >
                    Disable
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  onClick={startEnable2FA}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  Enable 2FA
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Enable 2FA Flow */}
        {setupMode === 'enable' && (
          <div className="bg-slate-700/30 rounded-xl p-6 space-y-6">
            {setupStep === 1 && (
              <>
                <div className="text-center mb-4">
                  <h4 className="text-lg font-semibold text-white mb-2">Step 1: Verify Your Identity</h4>
                  <p className="text-slate-400 text-sm">Enter your password to continue</p>
                </div>
                <div className="space-y-4 max-w-sm mx-auto">
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="pl-10 pr-10 bg-slate-700/50 border-slate-600 text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={cancelSetup} className="flex-1 border-slate-600">
                      Cancel
                    </Button>
                    <Button onClick={handleSetup2FA} disabled={processing} className="flex-1 bg-orange-500">
                      {processing ? 'Verifying...' : 'Continue'}
                    </Button>
                  </div>
                </div>
              </>
            )}

            {setupStep === 2 && (
              <>
                <div className="text-center mb-4">
                  <h4 className="text-lg font-semibold text-white mb-2">Step 2: Scan QR Code</h4>
                  <p className="text-slate-400 text-sm">Use Google Authenticator, Authy, or any TOTP app</p>
                </div>
                <div className="flex flex-col items-center space-y-4">
                  {qrCode && (
                    <div className="p-4 bg-white rounded-xl">
                      <img src={qrCode} alt="2FA QR Code" className="w-48 h-48" />
                    </div>
                  )}
                  <div className="text-center">
                    <p className="text-slate-400 text-sm mb-2">Can't scan? Enter this code manually:</p>
                    <div className="flex items-center justify-center space-x-2">
                      <code className="px-3 py-2 bg-slate-700 rounded-lg text-orange-400 font-mono text-sm">
                        {secret}
                      </code>
                      <Button size="sm" variant="ghost" onClick={copySecret}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="w-full max-w-sm space-y-4 pt-4">
                    <Label className="text-slate-300">Enter the 6-digit code from your app</Label>
                    <Input
                      type="text"
                      value={totpCode}
                      onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="000000"
                      maxLength={6}
                      className="text-center text-2xl tracking-[0.5em] bg-slate-700/50 border-slate-600 text-white"
                    />
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={cancelSetup} className="flex-1 border-slate-600">
                        Cancel
                      </Button>
                      <Button onClick={handleVerify2FA} disabled={processing} className="flex-1 bg-orange-500">
                        {processing ? 'Verifying...' : 'Verify & Enable'}
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {setupStep === 3 && (
              <>
                <div className="text-center mb-4">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">2FA Enabled Successfully!</h4>
                  <p className="text-slate-400 text-sm">Save your backup codes in a safe place</p>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-yellow-400 font-medium text-sm">Important: Save these backup codes</p>
                      <p className="text-yellow-400/70 text-xs mt-1">
                        If you lose access to your authenticator app, you can use these codes to login.
                        Each code can only be used once.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {backupCodes.map((code, index) => (
                    <div key={index} className="bg-slate-700 rounded-lg px-3 py-2 text-center">
                      <code className="text-green-400 font-mono text-sm">{code}</code>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center space-x-3">
                  <Button variant="outline" onClick={copyBackupCodes} className="border-slate-600">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Codes
                  </Button>
                  <Button onClick={cancelSetup} className="bg-green-600 hover:bg-green-700">
                    Done
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Disable 2FA Flow */}
        {setupMode === 'disable' && (
          <div className="bg-slate-700/30 rounded-xl p-6">
            <div className="text-center mb-4">
              <h4 className="text-lg font-semibold text-white mb-2">Disable Two-Factor Authentication</h4>
              <p className="text-slate-400 text-sm">Enter your password to confirm</p>
            </div>
            <div className="space-y-4 max-w-sm mx-auto">
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 bg-slate-700/50 border-slate-600 text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={cancelSetup} className="flex-1 border-slate-600">
                  Cancel
                </Button>
                <Button onClick={handleDisable2FA} disabled={processing} className="flex-1 bg-red-500 hover:bg-red-600">
                  {processing ? 'Disabling...' : 'Disable 2FA'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Change Password */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Key className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Password</h3>
              <p className="text-sm text-slate-400">Change your admin password</p>
            </div>
          </div>
          {!showPasswordChange && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowPasswordChange(true)}
              className="border-slate-600 text-slate-300"
            >
              Change Password
            </Button>
          )}
        </div>

        {showPasswordChange && (
          <div className="bg-slate-700/30 rounded-xl p-6">
            <div className="space-y-4 max-w-sm">
              <div>
                <Label className="text-slate-300">Current Password</Label>
                <Input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="mt-1 bg-slate-700/50 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label className="text-slate-300">New Password</Label>
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="mt-1 bg-slate-700/50 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label className="text-slate-300">Confirm New Password</Label>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-1 bg-slate-700/50 border-slate-600 text-white"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowPasswordChange(false);
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                  }}
                  className="flex-1 border-slate-600"
                >
                  Cancel
                </Button>
                <Button onClick={handleChangePassword} disabled={processing} className="flex-1 bg-blue-500">
                  {processing ? 'Changing...' : 'Update Password'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
