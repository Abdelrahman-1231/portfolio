// استيراد أنواع Metadata من Next.js للـ SEO
import type { Metadata } from "next";
// استيراد ملف التنسيقات العامة (CSS)
import "./globals.css";

// تحسين SEO للموقع - العنوان والوصف
export const metadata: Metadata = {
  title: "Abdelrahman Mohy El Dein | Portfolio",
  description: "Electronics and Communications Engineer - Personal Portfolio",
};

// الجذر الرئيسي للتطبيق - يمرر المحتوى إلى التخطيط الخاص باللغة
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
