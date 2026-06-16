// صفحة "الشهادات" - معرض صور الشهادات والدورات التدريبية
"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import { IconImagePlaceholder } from "@/components/Icons";
import type { Certificate } from "@/lib/types";

// مكون صفحة عرض الشهادات
export default function CertificatesPage() {
  const t = useTranslations("certificates");
  const ct = useTranslations("resume");
  const certificates = ct.raw("certificates") as Certificate[];
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle title={t("title")} subtitle={t("subtitle")} />

        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {certificates.map((cert, idx) => (
              <div
                key={idx}
                className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => cert.image && setSelectedImage(cert.image)}
              >
                <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-700 overflow-hidden">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        const el = e.target as HTMLImageElement;
                        el.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
                      <IconImagePlaceholder className="w-12 h-12" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-tight">{cert.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{cert.institution}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-slate-500 dark:text-slate-400">
            <p>لا توجد شهادات مضافة حالياً</p>
          </div>
        )}
      </div>

      {/* نافذة عرض الصورة بالحجم الكامل */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white text-3xl hover:text-slate-300 transition-colors"
          >
            &times;
          </button>
          <img
            src={selectedImage}
            alt="شهادة"
            className="max-w-full max-h-[90vh] rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}