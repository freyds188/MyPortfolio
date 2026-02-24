/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#22d3ee"
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"]
      },
      boxShadow: {
        card: "0 10px 30px rgba(34, 211, 238, 0.08)"
      }
    }
  },
  plugins: []
};
