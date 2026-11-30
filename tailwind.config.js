/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        editorial: {
          charcoal: "#171717",
          ivory: "#F5F1E8",
          gold: "#A58A61",
          goldDark: "#8B724C",
          white: "#FFFFFF",
          muted: "#6B6862",
        },
        brand: {
          maroon: "#171717",
          red: "#A58A61",
          brightRed: "#A58A61",
          hoverRed: "#8B724C",
          gold: "#A58A61",
          dark: "#171717",
          darkCard: "#1F1F1F",
          bgLight: "#F5F1E8",
          bgParchment: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        bebas: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
