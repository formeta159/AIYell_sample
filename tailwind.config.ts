import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 브랜드 팔레트 — '초록빛 예술' 프리미엄 무드
        forest: {
          DEFAULT: "#0E1A13", // 가장 어두운 숲 (다크 섹션 배경)
          900: "#0E1A13",
          800: "#15281C",
          700: "#1C3526",
        },
        moss: {
          DEFAULT: "#2F5A42", // 메인 그린
          600: "#2F5A42",
          500: "#3C7254",
          400: "#5C9171",
        },
        leaf: "#7FB069", // 생기 있는 잎새 (포인트)
        sand: "#F6F2E9", // 크림/모래 (밝은 섹션 배경)
        clay: "#C9A24B", // 골드 포인트 (프리미엄 액센트)
        ink: "#1A1F1B", // 본문 텍스트
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(14, 26, 19, 0.25)",
        card: "0 8px 30px -10px rgba(14, 26, 19, 0.18)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
