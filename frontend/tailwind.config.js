export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
      },
      backgroundImage: {
        hero: "linear-gradient(135deg, rgba(59,130,246,0.9), rgba(236,72,153,0.9))",
      },
    },
  },
  plugins: [],
};
