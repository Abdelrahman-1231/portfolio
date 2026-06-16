// مكون تبديل اللغة بين العربية والإنجليزية
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

// مكون زر تبديل اللغة
export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  // حالة الانتقال بين اللغات
  const [isPending, startTransition] = useTransition();

  // دالة تبديل اللغة: تغيير مسار URL مع الحفاظ على الصفحة الحالية
  const switchLocale = (newLocale: string) => {
    startTransition(() => {
      const segments = pathname.split("/").filter(Boolean);
      if (segments[0] === "en" || segments[0] === "ar") {
        segments[0] = newLocale;
      } else {
        segments.unshift(newLocale);
      }
      router.push("/" + segments.join("/"));
    });
  };

  return (
    <button
      onClick={() => switchLocale(locale === "ar" ? "en" : "ar")}
      disabled={isPending}
      className="px-3 py-1.5 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
    >
      {/* عرض EN في الوضع العربي والعكس */}
      {locale === "ar" ? "EN" : "AR"}
    </button>
  );
}
