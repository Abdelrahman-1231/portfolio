// صفحة "عنّي" - تعرض معلومات شخصية ومهنية عن صاحب الموقع
"use client";

// استيراد دالة الترجمة لجلب النصوص حسب اللغة
import { useTranslations } from "next-intl";
// مكون عنوان القسم
import SectionTitle from "@/components/SectionTitle";

// مكون صفحة "عنّي"
export default function AboutPage() {
  // جلب النصوص المترجمة لقسمي about و resume
  const t = useTranslations("about");
  const rt = useTranslations("resume");

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* عنوان الصفحة */}
        <SectionTitle title={t("title")} subtitle={t("subtitle")} />

        {/* قسم الصورة الشخصية والنبذة */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
          {/* الصورة الشخصية - بشكل مربع مع حواف مستديرة */}
          <div className="flex-shrink-0">
            <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl bg-gradient-to-br from-primary-200 to-primary-400 dark:from-primary-800 dark:to-primary-600 flex items-center justify-center shadow-xl">
              <img
                src="/images/profile.jpg"
                alt={t("imageAlt")}
                className="w-full h-full rounded-2xl object-cover"
                // إذا تعذر تحميل الصورة، يعرض الأحرف الأولى
                onError={(e) => {
                  const el = e.target as HTMLImageElement;
                  el.style.display = "none";
                  const parent = el.parentElement!;
                  parent.classList.add("text-white", "text-5xl", "font-bold");
                  parent.textContent = "A.M";
                }}
              />
            </div>
          </div>
          {/* النص التعريفي */}
          <div className="flex-1 text-center md:text-right">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              عبدالرحمن محي الدين عبده
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              {t("description")}
            </p>
            <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {rt("summary")}
            </p>
          </div>
        </div>

        {/* قسم المهارات - عرضها في بطاقات حسب التصنيف */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center md:text-right">
            {rt("skillsTitle")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* قراءة المهارات من ملف الترجمة وعرض كل تصنيف في بطاقة منفصلة */}
            {(rt.raw("skills") as Array<{ category: string; items: string[] }>).map((skillGroup) => (
              <div
                key={skillGroup.category}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                <h4 className="font-semibold text-slate-900 dark:text-white mb-4 text-center">
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-2 justify-center">
                  {/* عرض كل مهارة كوسمة (Tag) ملونة */}
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
