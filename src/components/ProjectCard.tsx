// مكون بطاقة المشروع
import { useTranslations } from "next-intl";
import { IconPdf, IconImagePlaceholder } from "./Icons";

// خصائص البطاقة: العنوان، الوصف، الوسوم، صورة/فيديو اختياري، PDF اختياري
type Props = {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  video?: string;
  pdf?: string;
};

// مكون بطاقة المشروع المستخدمة في صفحة المشاريع
export default function ProjectCard({ title, description, tags, image, video, pdf }: Props) {
  const t = useTranslations("projects");

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
      {/* حاوية الصورة/الفيديو - تعرض فيديو إن وجد، ثم صورة، ثم أيقونة افتراضية */}
      <div className="aspect-video bg-slate-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
        {video ? (
          <video src={video} controls className="w-full h-full object-cover" />
        ) : image ? (
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          // أيقونة افتراضية عند عدم وجود صورة
          <div className="text-slate-400 dark:text-slate-500 text-center p-4">
            <IconImagePlaceholder className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <span className="text-sm">{t("noImage")}</span>
          </div>
        )}
      </div>
      {/* محتوى البطاقة: العنوان، الوصف، الوسوم، رابط PDF */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">{description}</p>
        {/* عرض التقنيات المستخدمة كوسوم ملونة */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400"
            >
              {tag}
            </span>
          ))}
        </div>
        {/* رابط تحميل PDF إذا وجد */}
        {pdf && (
          <a
            href={pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline"
          >
            <IconPdf className="w-4 h-4" />
            PDF
          </a>
        )}
      </div>
    </div>
  );
}
