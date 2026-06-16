// صفحة "المشاريع" - تعرض جميع المشاريع في شبكة من البطاقات
"use client";

import { useTranslations } from "next-intl";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

// مكون صفحة المشاريع
export default function ProjectsPage() {
  const t = useTranslations("projects");

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* عنوان القسم */}
        <SectionTitle title={t("title")} subtitle={t("subtitle")} />

        {/* التحقق من وجود مشاريع لعرضها */}
        {projects.length > 0 ? (
          // شبكة من البطاقات - كل بطاقة تعرض مشروع
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                tags={project.tags}
                image={project.image}
                video={project.video}
                pdf={project.pdf}
              />
            ))}
          </div>
        ) : (
          // رسالة عند عدم وجود مشاريع
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto mb-4 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              No projects yet. Add your projects to <code className="text-primary-600 dark:text-primary-400">src/lib/projects.ts</code>
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
