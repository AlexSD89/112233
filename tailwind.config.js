/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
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
        brand: "var(--brand)",
        // 现代 Slate 灰色系
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        // 深空背景色系
        space: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#64748b",
          500: "#475569",
          600: "#334155",
          700: "#1e293b",
          800: "#0f172a",
          900: "#05080e", // 主深空背景
          950: "#020205",
        },
        // 青色强调色系
        cyan: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        // 现代灰色科技风动画
        "slate-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)",
            transform: "scale(1)",
          },
          "50%": {
            boxShadow: "0 0 40px rgba(34, 211, 238, 0.5)",
            transform: "scale(1.02)",
          },
        },
        "slate-glow": {
          "0%, 100%": {
            filter: "drop-shadow(0 0 8px rgba(34, 211, 238, 0.3))",
          },
          "50%": {
            filter: "drop-shadow(0 0 20px rgba(34, 211, 238, 0.6))",
          },
        },
        "slate-float": {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-6px)",
          },
        },
        "data-stream": {
          "0%": {
            opacity: "0",
            transform: "translateY(-20px) scale(0.9)",
          },
          "30%": {
            opacity: "1",
            transform: "translateY(-5px) scale(1)",
          },
          "70%": {
            opacity: "1",
            transform: "translateY(5px) scale(1)",
          },
          "100%": {
            opacity: "0",
            transform: "translateY(20px) scale(0.9)",
          },
        },
        "glass-shimmer": {
          "0%": {
            backgroundPosition: "-200% 0",
          },
          "100%": {
            backgroundPosition: "200% 0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // 现代灰色科技风动画
        "slate-pulse": "slate-pulse 2s ease-in-out infinite",
        "slate-glow": "slate-glow 3s ease-in-out infinite",
        "slate-float": "slate-float 4s ease-in-out infinite",
        "data-stream": "data-stream 2s linear infinite",
        "glass-shimmer": "glass-shimmer 2s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
