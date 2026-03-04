import React from 'react';
import { Shield, CheckCircle } from 'lucide-react';

export default function VerifiedBadge({ verified = false, size = 'default' }) {
  if (!verified) return null;

  const sizes = {
    small: { container: 'px-2 py-1 text-xs', icon: 'w-3 h-3' },
    default: { container: 'px-3 py-1 text-sm', icon: 'w-4 h-4' },
    large: { container: 'px-4 py-2 text-base', icon: 'w-5 h-5' }
  };

  const sizeClasses = sizes[size] || sizes.default;

  return (
    <div className={`inline-flex items-center space-x-1 bg-success/10 text-success rounded-full ${sizeClasses.container} font-semibold`}>
      <Shield className={`${sizeClasses.icon} fill-success`} />
      <span>Verified</span>
    </div>
  );
}

export function VerifiedIcon({ size = 'default', className = '' }) {
  const sizes = {
    small: 'w-4 h-4',
    default: 'w-5 h-5',
    large: 'w-6 h-6'
  };

  const sizeClass = sizes[size] || sizes.default;

  return (
    <div className={`relative ${className}`} title="Verified Vendor">
      <CheckCircle className={`${sizeClass} text-success fill-success`} />
    </div>
  );
}
