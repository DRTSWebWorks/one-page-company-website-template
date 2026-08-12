module.exports = {
  content: ["./index.html", "./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00040f",
        surface: "#070c19",
        panel: "#0d1424",
        line: "#202b3d",
        white: "#f4f7f8",
        muted: "#9aa8b8",
        secondary: "#00dce6",
        secondarySoft: "#9dedf0",
      },
      fontFamily: {
        display: ["Space Grotesk", "Arial", "sans-serif"],
        sans: ["Space Grotesk", "Arial", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      boxShadow: {
        panel: "0 32px 90px rgba(0, 2, 10, 0.55)",
      },
    },
    screens: {
      xs: "480px",
      ss: "620px",
      sm: "768px",
      md: "1060px",
      lg: "1200px",
      xl: "1700px",
    },
  },
  plugins: [],
}
