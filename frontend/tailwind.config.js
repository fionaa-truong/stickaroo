/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["var(--font-outfit)"],
      },
      colors: {
        "baby-pink": "#F8E8EE",
        "chewed-gum": "#F3D0D7",
        "cherry-blossom": "#F2BED1",
        taffy: "#E8A0BF",
        rose: "#CA8787",
        magenta: "#E0AED0",
        lavender: "#E5D9F2",
        lilac: "#BEAEE2",
        mauve: "#AC87C5",
        "grape-jelly": "#756AB6",
        "warm-white": "#F6F5F2",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        "::-webkit-scrollbar": {
          width: "5px",
          height: "5px",
        },
        "::-webkit-scrollbar-thumb": {
          backgroundColor: "#f266a3",
        },
        "::-webkit-scrollbar-track": {
          backgroundColor: "#cccccc",
        },
        "::-webkit-details-marker": {
          display: "none",
        },
      };

      addUtilities(newUtilities, ["responsive", "hover"]);
    },
  ],
};
