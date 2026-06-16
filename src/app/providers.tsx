// هذا مكون Client-side - مسؤول عن إدارة الثيم والاتجاه
"use client";

import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";

// مزود الخدمات: يوفر خاصية الوضع الليلي/النهاري والاتجاه (RTL/LTR)
export function Providers({ children, locale }: { children: ReactNode; locale: string }) {
  return (
    // ThemeProvider من next-themes يدير الوضع الليلي والنهاري
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {/* تحديد اتجاه الصفحة حسب اللغة - RTL للعربية و LTR للإنجليزية */}
      <div dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
        {children}
      </div>
    </ThemeProvider>
  );
}
