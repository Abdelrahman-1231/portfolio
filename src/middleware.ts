// الوسيط (Middleware) - يكتشف لغة المستخدم ويعيد التوجيه للصفحة المناسبة
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// إنشاء الوسيط باستخدام إعدادات التوجيه (اللغات المدعومة)
export default createMiddleware(routing);

// تحديد المسارات التي يشملها الوسيط - كل المسارات ما عدا API والملفات الثابتة
export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
