// مقطع المهارات - عرض تصنيفي مع badges
import type { SkillGroup } from "@/lib/types";

type Props = { skills: SkillGroup[]; title: string };

export default function SkillsSection({ skills, title }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        🛠 {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {skills.map((group) => (
          <div key={group.category} className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-3 text-center">{group.category}</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {group.items.map((item) => (
                <span key={item} className="px-2.5 py-1 text-xs rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
