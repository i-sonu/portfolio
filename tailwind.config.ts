import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        secondary: "hsl(var(--secondary))",
        // engineered-glass palette
        ink: {
          950: "#08080a",
          900: "#0a0a0c",
          850: "#101014",
          800: "#14141a",
          700: "#1a1a22",
        },
        bone: {
          50: "#f6f5f2",
          100: "#ecebe6",
          200: "#d4d3cd",
          300: "#9a9994",
          400: "#6c6b66",
        },
        deep: {
          400: "#155977",
          500: "#0d4466",
          600: "#0a3854",
          700: "#072c42",
          800: "#051f30",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        glass: "1.25rem",
      },
      letterSpacing: {
        crunch: "-0.045em",
      },
    },
  },
  plugins: [],
};

export default config;
