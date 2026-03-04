import React from 'react';

export default function Logo({ className = '', size = 'default' }) {
  const sizes = {
    small: 'h-8',
    default: 'h-10',
    large: 'h-16'
  };

  const sizeClass = sizes[size] || sizes.default;

  return (
    <img
      src="https://customer-assets.emergentagent.com/job_local-artisans-6/artifacts/1vv3tu6w_total%20need%20logo.png"
      alt="Total Needs Logo"
      className={`${sizeClass} w-auto ${className}`}
    />
  );
}

export function LogoWithText({ className = '' }) {
  return (
    <div className={`flex items-center ${className}`}>
      <Logo size="default" />
    </div>
  );
}
