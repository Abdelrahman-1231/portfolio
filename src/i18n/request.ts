// إعداد طلبات الترجمة - تحميل ملف JSON المناسب حسب اللغة
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  // الحصول على اللغة المطلوبة
  let locale = await requestLocale;
  // التحقق من أن اللغة مدعومة، وإلا استخدام اللغة الافتراضية
  if (!locale || !routing.locales.includes(locale as "en" | "ar")) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    // تحميل ملف الترجمة المناسب (ar.json أو en.json)
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
