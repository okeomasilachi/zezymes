import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        // body / UI — DM Sans (humanist, warm)
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        // headings / display — Syne (geometric, bold, precise)
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          blue: "#1E73BE",
          dark: "#124b80",
          light: "#2b84d4",
          botanical: "#1E73BE",
        },
        brand: {
          DEFAULT: "#1E73BE",
          hover: "#185ea0",
          light: "#e8f2fa",
          dark: "#124b80",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        botanical: {
          DEFAULT: "#1E73BE",
          dark: "#124b80",
          obsidian: "#0d2844",
          light: "#2b84d4",
          hover: "#185ea0",
          surface: "#f0f6fb",
        },
        electric: {
          DEFAULT: "#1E73BE",
          lime: "#8CEE05",
          hover: "#2b84d4",
          glow: "rgba(30, 115, 190, 0.35)",
        },
        sand: {
          50: "#fdfbf7",
          100: "#FBF0E4",
          200: "#F3E5D4",
          300: "#e6d3bd",
        },
        star: "#008450",
      },
      keyframes: {
        'partner-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'partner-scroll': 'partner-scroll 35s linear infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
      },
      boxShadow: {
        'glow-electric': '0 0 25px -5px rgba(0, 229, 117, 0.4)',
        'glow-subtle': '0 10px 30px -10px rgba(0, 229, 117, 0.2)',
        '3d-float': '0 20px 40px -15px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1) inset',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
