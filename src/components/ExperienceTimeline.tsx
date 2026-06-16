// مكون الجدول الزمني للخبرات العملية
import type { Experience } from "@/lib/types";

type Props = { experiences: Experience[]; title: string };

export default function ExperienceTimeline({ experiences, title }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
        💼 {title}
      </h2>
      <div className="space-y-0">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative pr-8 pb-8 last:pb-0">
            <div className="absolute right-0 top-1 w-3 h-3 rounded-full bg-primary-500 ring-4 ring-white dark:ring-slate-800 z-10" />
            {idx < experiences.length - 1 && (
              <div className="absolute right-[5px] top-4 w-[2px] h-full bg-slate-200 dark:bg-slate-700" />
            )}
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
                <h3 className="font-semibold text-slate-900 dark:text-white">{exp.title}</h3>
                <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">{exp.period}</span>
              </div>
              {exp.company && (
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{exp.company}</p>
              )}
              <ul className="space-y-1">
                {exp.points.map((point, i) => (
                  <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                    <span className="text-primary-500 mt-1.5 flex-shrink-0">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
