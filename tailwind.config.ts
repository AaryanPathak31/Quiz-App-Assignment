import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
        handwriting: ['"Comic Sans MS"', '"Chalkboard SE"', 'sans-serif'],
      },
      colors: {
        // Specific colors from your latest screenshot
        'brand-dark': '#1F3A47',   // The dark text color
        'brand-blue': '#2994ba',   // The active blue
        'question-bg': '#dcf6fa',  // The light cyan question box
        'hover-blue': '#e0f7ff',   // Darker hover background
        'hover-border': '#8adbf0', // Darker hover border
      },
      backgroundImage: {
        'main-gradient': 'linear-gradient(135deg, #a5dff5 0%, #d4effc 50%, #e6eefc 100%)',
      },
      boxShadow: {
        'card': '0 20px 60px -10px rgba(31, 58, 71, 0.15)',
        'sticker': '5px 5px 15px rgba(0,0,0,0.1)',
      }
    },
  },
  plugins: [],
};
export default config;