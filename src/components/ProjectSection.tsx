// مقطع مشروع التخرج
import type { AcademicProject } from "@/lib/types";

type Props = { project: AcademicProject; title: string };

export default function ProjectSection({ project, title }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        📁 {title}
      </h2>
      <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{project.name}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{project.description}</p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
          <span className="font-medium text-slate-900 dark:text-white">الدور: </span>{project.role}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="px-2.5 py-1 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
