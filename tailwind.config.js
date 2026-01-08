/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "480px", // extra small
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px", // custom large
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      // backgroundImage: {
      //   "diagonal-fade":
      //     "linear-gradient(55deg, #202020 20%, rgba(0,0,0,0) 80%)",
      //   "text-gradient":
      //     "linear-gradient(to right, #5330f1 12.31%, #c585d8 31.82%, #fa4b9a 55.82%, #ff8c6c 74.32%, #ff3800 95.82%)",
      // },
      colors: {
        primary: {
          DEFAULT: "rgb(var(--primary))",
          foreground: "rgb(var(--primary) / 0.1)",
          secondary: "rgb(var(--primary-secondary) )",
          80: "rgb(var(--primary) / 0.8)",
          50: "rgb(var(--primary) / 0.5)",
          10: "rgb(var(--primary) / 0.1)",
        },
        background: {
          DEFAULT: "rgb(var(--background))",
          50: "rgb(var(--background) / 0.5)",
          55: "rgb(var(--background) / 0.55)",
          70: "rgb(var(--background) / 0.7)",
          0: "rgb(var(--background) / 0)",
        },
        foreground: {
          DEFAULT: "rgb(var(--foreground))",
          secondary: "rgb(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "rgb(var(--muted))",
        },
        border: {
          DEFAULT: "rgb(var(--border))",
          20: "rgb(var(--border)  / 0.2)",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary))",
          60: "rgb(var(--secondary) / 0.6)",
          40: "rgb(var(--secondary) / 0.4)",
          70: "rgb(var(--secondary) / 0.7)",
          80: "rgb(var(--secondary) / 0.8)",
        },
      },
    },
  },
  darkMode: "class",
  plugins: [],
};

module.exports = config;
