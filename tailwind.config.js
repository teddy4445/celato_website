/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./main.js", "./scripts/**/*.js"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070C16",
          900: "#0B1324",
          800: "#172033"
        },
        slate: {
          700: "#3E485C",
          600: "#586174",
          500: "#737C8E",
          400: "#9AA2B1",
          300: "#C7CDD8",
          200: "#E0E4EB",
          100: "#EEF1F5"
        },
        cloud: {
          50: "#F8FAFD",
          DEFAULT: "#F5F7FB"
        },
        celato: {
          blue: "#5267F5",
          "blue-dark": "#4054DE",
          aqua: "#31C8C0",
          success: "#2FA36B",
          warning: "#D99A2B",
          danger: "#C74C58",
          info: "#3B82C4"
        }
      },
      fontFamily: {
        heading: ['"Instrument Sans"', '"Inter"', '"Helvetica Neue"', "Arial", "sans-serif"],
        body: ['"Inter"', '"Helvetica Neue"', "Arial", "sans-serif"]
      },
      borderRadius: {
        button: "10px",
        card: "14px",
        panel: "18px",
        hero: "24px"
      },
      boxShadow: {
        celatoSm: "0 4px 14px rgba(11, 19, 36, 0.06)",
        celatoMd: "0 14px 40px rgba(11, 19, 36, 0.09)",
        celatoLg: "0 24px 70px rgba(11, 19, 36, 0.12)"
      },
      maxWidth: {
        page: "1240px"
      },
      transitionTimingFunction: {
        main: "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      screens: {
        xs: "420px"
      }
    }
  },
  plugins: []
};
