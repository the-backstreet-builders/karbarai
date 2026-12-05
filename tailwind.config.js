/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F6F1",
        ink: "#13201A",
        stone: "#66716B",
        line: "#E8E6DC",
        brand: { DEFAULT: "#0F6B54", deep: "#0A4A3A", soft: "#E6F2EC", mid: "#CFE6DC" },
        amber: { DEFAULT: "#F2A91F", deep: "#8A5A00", soft: "#FFF3D6", ink: "#3A2600" },
        rose: { DEFAULT: "#C0392B", soft: "#FDECE9" }
      },
      fontFamily: { bn: ['"Noto Sans Bengali"', "system-ui", "sans-serif"] },
      borderRadius: { card: "28px", sheet: "36px" },
      boxShadow: {
        soft: "0 14px 34px -16px rgba(15,107,84,.28)",
        lift: "0 22px 50px -20px rgba(10,74,58,.45)",
        glow: "0 18px 40px -10px rgba(242,169,31,.6)"
      }
    }
  },
  plugins: []
};
