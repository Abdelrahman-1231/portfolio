// إعدادات التوجيه واللغات المدعومة في الموقع
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ar"],          // اللغات المدعومة: إنجليزي وعربي
  defaultLocale: "ar",            // اللغة الافتراضية: العربية
  localePrefix: "as-needed",      // إظهار بادئة اللغة فقط عند الحاجة
});
