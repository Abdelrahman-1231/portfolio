// مكون عنوان القسم - يستخدم في جميع الصفحات لتوحيد شكل العناوين

// تعريف الخصائص: العنوان وعنوان فرعي اختياري
type Props = {
  title: string;
  subtitle?: string;
};

// مكون عنوان القسم مع خط سفلي مزخرف
export default function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
        {title}
      </h2>
      {/* عرض العنوان الفرعي إذا كان موجوداً */}
      {subtitle && (
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      {/* خط زخرفي أسفل العنوان */}
      <div className="mt-4 mx-auto w-20 h-1 bg-primary-500 rounded-full" />
    </div>
  );
}
