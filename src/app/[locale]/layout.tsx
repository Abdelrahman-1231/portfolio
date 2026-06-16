// استيراد مكتبة الترجمة متعددة اللغات
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Providers } from "../providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// تعريف نوع Props لاستقبال اللغة من المسار
type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

// التخطيط الرئيسي حسب اللغة - يغلف الصفحات بالشريط العلوي والتذييل
export default async function LocaleLayout({ children, params: { locale } }: Props) {
  // التحقق من أن اللغة مدعومة
  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }

  // تحميل رسائل الترجمة من ملف JSON
  const messages = await getMessages();

  return (
    // تحديد لغة الصفحة واتجاهها للـ SEO والـ RTL
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body>
        {/* مزود الخدمات: يدير الثيم والاتجاه */}
        <Providers locale={locale}>
          {/* مزود الترجمة: يوفر النصوص المترجمة لجميع الصفحات */}
          <NextIntlClientProvider messages={messages}>
            {/* الشريط العلوي للتنقل بين الصفحات */}
            <Navbar />
            {/* المحتوى الرئيسي للصفحة الحالية */}
            <main className="min-h-screen">{children}</main>
            {/* تذييل الصفحة */}
            <Footer />
          </NextIntlClientProvider>
        </Providers>
      </body>
    </html>
  );
}
