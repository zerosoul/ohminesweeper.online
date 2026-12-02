// import { plugin } from 'postcss'
import plugin from "tailwindcss/plugin";
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))"
      },
      animation: {
        "balloon-float": "balloon-float 3s ease-in-out infinite"
      },
      keyframes: {
        // 气球轻轻上下飘（和中国传统色网站的入口一致）
        "balloon-float": {
          "0%, 100%": { transform: "translateY(0) rotate(-5deg)" },
          "50%": { transform: "translateY(-3px) rotate(5deg)" }
        }
      }
    }
  },
  plugins: [
    plugin(function ({ addVariant }) {
      addVariant("fullscreen", "&:fullscreen");
    })
  ]
};
export default config;
