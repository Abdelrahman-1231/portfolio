// هذا ملف الصفحة الرئيسية - يعرض الترحيب ومعلوماتك الأساسية
"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import { SOCIAL_LINKS } from "@/lib/constants";
import { IconWhatsApp, IconLinkedIn, IconEmail } from "@/components/Icons";

// مكون الصفحة الرئيسية
export default function HomePage() {
  // جلب نصوص الترجمة لقسمي home و contact
  const t = useTranslations("home");
  const ct = useTranslations("contact");

  return (
    <>
      {/* القسم العلوي (Hero) - عرض الصورة الشخصية والاسم والوصف */}
      <section className="relative overflow-hidden">
        {/* خلفية متدرجة لطيفة */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-transparent dark:from-primary-950/20" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-32">
          {/* تخطيط مرن: الصورة على اليمين والنص على اليسار */}
          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* النصوص */}
            <div className="flex-1 text-center md:text-right">
              {/* شارة التخصص */}
              <div className="inline-block px-3 py-1 mb-4 text-xs font-medium rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
                {t("title")}
              </div>
              {/* الاسم الكبير */}
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
                {t("name")}
              </h1>
              {/* الجملة الوصفية */}
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                {t("description")}
              </p>
              {/* الملخص المهني */}
              <p className="mt-4 text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                {t("summary")}
              </p>
              {/* أزرار التنقل */}
              <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
                <Link
                  href="/about"
                  className="px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-medium transition-colors"
                >
                  {t("cta")}
                </Link>
                <Link
                  href="/resume"
                  className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Resume
                </Link>
              </div>
            </div>
            {/* الصورة الشخصية بشكل دائري */}
            <div className="flex-shrink-0">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-primary-200 to-primary-400 dark:from-primary-800 dark:to-primary-600 flex items-center justify-center shadow-2xl">
                <img
                  src="/images/profile.jpg"
                  alt={t("name")}
                  className="w-full h-full rounded-full object-cover"
                  // إذا لم توجد الصورة، يتم عرض الأحرف الأولى A.M
                  onError={(e) => {
                    const el = e.target as HTMLImageElement;
                    el.style.display = "none";
                    const parent = el.parentElement!;
                    parent.classList.add("text-white", "text-6xl", "font-bold");
                    parent.textContent = "A.M";
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* قسم المهارات الرئيسية - 3 بطاقات تعرض مجالات الخبرة */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "💻", title: "البرمجة والذكاء الاصطناعي", desc: "تطوير البرامج ودمج الذكاء الاصطناعي في الحلول البرمجية باستخدام أحدث التقنيات." },
              { icon: "⚡", title: "الكهرباء والقدرة", desc: "خبرة في كهرباء القدرة والتركيبات والصيانة لأنظمة الكهرباء المختلفة." },
              { icon: "📡", title: "الشبكات والأمن", desc: "معرفة في الشبكات وأنظمة كاميرات المراقبة والحلول الأمنية." },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم التواصل - أزرار للواتساب ولينكد إن والبريد الإلكتروني */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <SectionTitle title={ct("title")} subtitle={ct("subtitle")} />
          <div className="flex flex-wrap justify-center gap-4">
            {/* زر واتساب - رابط مباشر للدردشة */}
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium transition-colors"
            >
              <IconWhatsApp className="w-5 h-5" />
              WhatsApp
            </a>
            {/* زر لينكد إن */}
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-medium transition-colors"
            >
              <IconLinkedIn className="w-5 h-5" />
              LinkedIn
            </a>
            {/* زر البريد الإلكتروني */}
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <IconEmail className="w-5 h-5" />
              Email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
