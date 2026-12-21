/** @type {import('tailwindcss').Config} */
// Pastikan plugin daisyui tetap ada. Gabungkan theme.extend ini ke config yang sudah ada.
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2980b9",
          dark: "#1c6ea4",
        },
      },
      fontFamily: {
        segoe: ['"Segoe UI"', "Arial", "sans-serif"],
        arial: ["Arial", "sans-serif"],
      },
      keyframes: {
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-24px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(24px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        shakeError: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-4px)" },
          "75%": { transform: "translateX(4px)" },
        },
        heroFadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        cardFadeUp: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        villaHeroFadeIn: {
          from: { opacity: "0", transform: "translateY(-10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },
        kenBurns: {
          from: { transform: "scale(1)" },
          to: { transform: "scale(1.08)" },
        },
        growBar: {
          from: { width: "0" },
        },
        detailFadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        overlayFadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        popupPopIn: {
          from: { opacity: "0", transform: "scale(0.96) translateY(8px)" },
          to: { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        dashFadeDown: {
          from: { opacity: "0", transform: "translateY(-10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        dashFadeUp: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        filterPanelIn: {
          from: { opacity: "0", transform: "translateY(-8px)", maxHeight: "0px" },
          to: { opacity: "1", transform: "translateY(0)", maxHeight: "260px" },
        },
        chipIn: {
          from: { opacity: "0", transform: "translateY(6px) scale(0.92)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        popIn: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "60%": { transform: "scale(1.12)", opacity: "1" },
          "100%": { transform: "scale(1)" },
        },
        skeletonShimmer: {
          "0%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0 50%" },
        },
      },
      animation: {
        "slide-in-left": "slideInLeft 0.7s ease both",
        "slide-in-right": "slideInRight 0.7s ease both",
        "shake-error": "shakeError 0.3s ease",
        "hero-fade-up": "heroFadeUp 0.8s ease both",
        "card-fade-up": "cardFadeUp 0.6s ease both",
        "villa-hero-fade-in": "villaHeroFadeIn 0.6s ease both",
        float: "float 8s ease-in-out infinite",
        "ken-burns": "kenBurns 18s ease-in-out infinite alternate",
        "grow-bar": "growBar 0.9s 0.5s ease both",
        "detail-fade-up": "detailFadeUp 0.5s ease both",
        "overlay-fade-in": "overlayFadeIn 0.2s ease",
        "popup-pop-in": "popupPopIn 0.25s ease",
        "dash-fade-down": "dashFadeDown 0.4s ease backwards",
        "dash-fade-up": "dashFadeUp 0.5s ease backwards",
        "dash-fade-up-panel": "dashFadeUp 0.5s ease 0.15s backwards",
        "dash-fade-up-item": "dashFadeUp 0.4s ease backwards",
        "filter-panel-in": "filterPanelIn 0.35s cubic-bezier(0.22,1,0.36,1) both",
        "chip-in": "chipIn 0.35s ease both",
        "pop-in": "popIn 0.3s ease",
        shimmer: "skeletonShimmer 1.4s ease infinite",
      },
    },
  },
  plugins: [require("daisyui")],
};
