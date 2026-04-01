module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#0047AB",
          foreground: "#FFFFFF"
        },
        secondary: {
          DEFAULT: "#F1F5F9",
          foreground: "#0F172A"
        },
        destructive: {
          DEFAULT: "#E63946",
          foreground: "#FFFFFF"
        },
        success: {
          DEFAULT: "#008753",
          foreground: "#FFFFFF"
        },
        muted: {
          DEFAULT: "#F1F5F9",
          foreground: "#64748B"
        },
        accent: {
          DEFAULT: "#F1F5F9",
          foreground: "#0F172A"
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F172A"
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F172A"
        },
        // Futuristic 3D Theme Colors
        futuristic: {
          dark: "#0a1628",
          navy: "#1a365d",
          deep: "#0f2847",
          gold: "#DAA520",
          goldLight: "#FFD700",
          goldDark: "#B8860B"
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};