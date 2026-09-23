export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
        "./PageComponents/**/*.{js,ts,jsx,tsx}",
        "./Layout/**/*.{js,ts,jsx,tsx}",

    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        googleSans: ["var(--font-google-sans)"],
      },
    },
  },
  plugins: [],
};