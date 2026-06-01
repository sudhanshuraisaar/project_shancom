export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#020617",
        midnight: "#0F172A",
        violetGlow: "#8B5CF6",
        cyanGlow: "#22D3EE"
      },
      boxShadow: {
        glow: "0 0 80px rgba(34, 211, 238, 0.18)"
      },
      animation: {
        marquee: "marquee 26s linear infinite",
        float: "float 8s ease-in-out infinite"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" }
        }
      }
    }
  },
  plugins: []
};
