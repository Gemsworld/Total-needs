import React from 'react';

export default function Logo({ className = '', size = 'default' }) {
  const sizes = {
    small: { container: 'w-8 h-8', text: 'text-base' },
    default: { container: 'w-10 h-10', text: 'text-xl' },
    large: { container: 'w-16 h-16', text: 'text-3xl' }
  };

  const sizeClasses = sizes[size] || sizes.default;

  return (
    <div className={`${sizeClasses.container} bg-gradient-to-br from-primary to-blue-700 rounded-lg flex items-center justify-center shadow-lg ${className}`}>
      <span className={`${sizeClasses.text} font-bold text-white`}>TN</span>
    </div>
  );
}

export function LogoWithText({ className = '', showTagline = false }) {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <Logo />
      <div>
        <div className="flex items-center space-x-2">
          <span className="text-xl md:text-2xl font-heading font-bold text-primary">TOTAL</span>
          <span className="text-xl md:text-2xl font-heading font-bold text-foreground">NEEDS</span>
        </div>
        {showTagline && (
          <p className="text-xs text-muted-foreground">Your Trusted Local Directory</p>
        )}
      </div>
    </div>
  );
}
