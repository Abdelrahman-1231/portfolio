// مقطع المؤهلات العلمية
import type { Education } from "@/lib/types";

type Props = { education: Education[]; title: string };

export default function EducationSection({ education, title }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        🎓 {title}
      </h2>
      {education.map((edu, idx) => (
        <div key={idx} className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-slate-900 dark:text-white">{edu.degree}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{edu.institution} | {edu.year}</p>
        </div>
      ))}
    </div>
  );
}
