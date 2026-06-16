// استيراد نوع Config من Tailwind CSS للمساعدة في كتابة الإعدادات
import type { Config } from "tailwindcss";

const config: Config = {
  // المسارات التي سيتم البحث فيها عن فئات Tailwind
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // تفعيل الوضع الليلي باستخدام كلاس "dark" على عنصر html
  darkMode: "class",
  theme: {
    extend: {
      // ألوان مخصصة للموقع - درجات النيلي (Indigo)
      colors: {
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
      },
      // الخطوط المخصصة (يتم التحكم بها عبر CSS باستخدام [dir="rtl"])
      fontFamily: {
        arabic: ["Cairo", "sans-serif"],
        english: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
