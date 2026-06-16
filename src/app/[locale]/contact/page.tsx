// صفحة "اتصل بي" - نموذج تواصل ومعلومات الاتصال
"use client";

import { useTranslations } from "next-intl";
import { useState, FormEvent } from "react";
import SectionTitle from "@/components/SectionTitle";
import { SOCIAL_LINKS } from "@/lib/constants";
import { IconWhatsApp } from "@/components/Icons";
import type { Contact } from "@/lib/types";

// مكون صفحة التواصل
export default function ContactPage() {
  const t = useTranslations("contact");
  // قراءة بيانات التواصل من ملف الترجمة
  const c = useTranslations("resume").raw("contact") as Contact;
  // حالة إرسال النموذج
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // دالة معالجة إرسال النموذج
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    // محاكاة إرسال (يحتاج ربط بخدمة بريد إلكتروني)
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1000);
  };

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* عنوان القسم */}
        <SectionTitle title={t("title")} subtitle={t("subtitle")} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* النموذج */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
            {sent ? (
              // رسالة النجاح بعد الإرسال
              <div className="text-center py-12">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">شكراً لتواصلك!</h3>
                <p className="text-slate-500 dark:text-slate-400">سأعود إليك في أقرب وقت ممكن.</p>
              </div>
            ) : (
              // نموذج الإدخال: الاسم، البريد، الرسالة
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    {t("form.name")}
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    {t("form.email")}
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    {t("form.message")}
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-medium transition-colors"
                >
                  {sending ? t("form.sending") : t("form.send")}
                </button>
              </form>
            )}
          </div>

          {/* معلومات التواصل */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">{t("info")}</h3>
              <div className="space-y-3">
                {/* عرض الهاتف */}
                <a href={`tel:${c.phone}`} className="flex items-center gap-3 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <span className="text-lg">📞</span>
                  <span>{c.phone}</span>
                </a>
                {/* عرض البريد الإلكتروني */}
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="flex items-center gap-3 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors break-all">
                  <span className="text-lg">✉️</span>
                  <span>{c.email}</span>
                </a>
                {/* رابط لينكد إن */}
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <span className="text-lg">🔗</span>
                  <span>LinkedIn</span>
                </a>
                {/* عرض الموقع */}
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <span className="text-lg">📍</span>
                  <span>{c.location}</span>
                </div>
              </div>
            </div>

            {/* زر واتساب مباشر */}
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-medium transition-colors"
            >
              <IconWhatsApp className="w-5 h-5" />
              {t("whatsapp")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
