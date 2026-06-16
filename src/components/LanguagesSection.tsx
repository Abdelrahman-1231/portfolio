// مقطع اللغات
import type { Language } from "@/lib/types";

type Props = { languages: Language[]; title: string };

export default function LanguagesSection({ languages, title }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        🌍 {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {languages.map((lang) => (
          <div key={lang.name} className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <span className="font-medium text-slate-900 dark:text-white">{lang.name}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{lang.level}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
