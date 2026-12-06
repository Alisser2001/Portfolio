/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        enter: {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        enter: "enter .4s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      fontFamily: {
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "Fira Code", "monospace"],
      },
      colors: {
        background: "#0b0d14",
        surface: "#11141c",
        raised: "#1a1e28",
        line: {
          DEFAULT: "rgb(238 240 245 / 0.08)",
          strong: "rgb(238 240 245 / 0.16)",
        },
        fg: {
          DEFAULT: "#eef0f5",
          2: "#a3a9b8",
          3: "#8a92a6",
        },
        accent: "#60a5fa",
      },
    },
  },
  plugins: [],
}
