/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#10243a",
        bluebrand: "#1769aa",
        skybrand: "#dceeff"
      }
    }
  },
  plugins: []
};
