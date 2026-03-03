# Adding Your Custom Logo to Total Needs

## Current Logo
The app currently uses a modern gradient logo with "TN" initials. The logo appears in:
- Navbar (top of every page)
- Footer
- All branding materials

## How to Add Your Custom Logo

### Option 1: Using an Image URL

1. Upload your logo to an image hosting service (Imgur, Cloudinary, etc.)
2. Update the Logo component at `/app/frontend/src/components/Logo.js`:

```javascript
export default function Logo({ className = '', size = 'default' }) {
  const sizes = {
    small: { width: 32, height: 32 },
    default: { width: 40, height: 40 },
    large: { width: 64, height: 64 }
  };

  const sizeClasses = sizes[size] || sizes.default;

  return (
    <img
      src="YOUR_LOGO_URL_HERE"
      alt="Total Needs Logo"
      width={sizeClasses.width}
      height={sizeClasses.height}
      className={`rounded-lg ${className}`}
    />
  );
}
```

### Option 2: Using a Local Image File

1. Place your logo file in `/app/frontend/public/` directory
   - Example: `/app/frontend/public/logo.png`

2. Update the Logo component:

```javascript
export default function Logo({ className = '', size = 'default' }) {
  return (
    <img
      src="/logo.png"
      alt="Total Needs Logo"
      className={`h-10 w-auto ${className}`}
    />
  );
}
```

### Option 3: Using SVG Inline

For best quality and performance, use an inline SVG:

```javascript
export default function Logo({ className = '' }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 100 100"
      className={className}
    >
      {/* Your SVG path data here */}
      <circle cx="50" cy="50" r="40" fill="#0047AB" />
      <text x="50" y="60" fontSize="40" fill="white" textAnchor="middle">TN</text>
    </svg>
  );
}
```

## Logo Specifications

### Recommended Sizes
- **Navbar**: 40x40px (default)
- **Footer**: 40x40px
- **Favicon**: 32x32px, 16x16px

### File Formats
- **Best**: SVG (scalable, small file size)
- **Good**: PNG with transparency
- **Acceptable**: JPG (no transparency)

### Design Guidelines
- Keep it simple and recognizable
- Ensure it works on both light and dark backgrounds
- Use the brand colors:
  - Primary Blue: #0047AB
  - Red Accent: #E63946
  - Green: #008753

## Current Logo Locations

The logo component is used in:
1. `/app/frontend/src/components/Navbar.js` - Top navigation
2. `/app/frontend/src/components/Footer.js` - Bottom footer

After updating the Logo component, both locations will automatically use your new logo.

## Testing Your Logo

1. Save your changes
2. The app will hot-reload automatically
3. Check the logo appears correctly at different sizes
4. Test on mobile devices (responsive design)

## Need Help?

If you have a logo file but need assistance implementing it, please provide:
- The logo file (PNG, SVG, or JPG)
- Preferred size/dimensions
- Any specific styling requirements
