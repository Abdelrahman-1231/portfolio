// صفحة "السيرة الذاتية" (CV) - عرض احترافي بتنسيق Timeline
"use client";

import { useTranslations } from "next-intl";
import SectionTitle from "@/components/SectionTitle";
import ResumeHeader from "@/components/ResumeHeader";
import ResumeSummary from "@/components/ResumeSummary";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import EducationSection from "@/components/EducationSection";
import ProjectSection from "@/components/ProjectSection";
import SkillsSection from "@/components/SkillsSection";
import LanguagesSection from "@/components/LanguagesSection";
import CertificatesSection from "@/components/CertificatesSection";
import { IconDownload, IconWhatsApp } from "@/components/Icons";
import { SOCIAL_LINKS } from "@/lib/constants";
import type { Contact, Experience, Education, AcademicProject, SkillGroup, Language, Certificate } from "@/lib/types";

export default function ResumePage() {
  const t = useTranslations("resume");
  const contact = t.raw("contact") as Contact;
  const experiences = t.raw("experience") as Experience[];
  const education = t.raw("education") as Education[];
  const project = t.raw("project") as AcademicProject;
  const skills = t.raw("skills") as SkillGroup[];
  const languages = t.raw("languages") as Language[];
  const certificates = t.raw("certificates") as Certificate[];

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionTitle title={t("title")} />

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
          <ResumeHeader contact={contact} />

          <div className="p-6 md:p-8 space-y-8">
            <div className="flex justify-center">
              <a
                href="/pdfs/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-medium transition-colors"
              >
                <IconDownload className="w-5 h-5" />
                {t("download")}
              </a>
            </div>

            <ResumeSummary summary={t("summary")} summaryTitle={t("summaryTitle")} />

            <ExperienceTimeline experiences={experiences} title={t("experienceTitle")} />

            <EducationSection education={education} title={t("educationTitle")} />

            <ProjectSection project={project} title={t("projectTitle")} />

            <CertificatesSection certificates={certificates} title={t("certificatesTitle")} />

            <SkillsSection skills={skills} title={t("skillsTitle")} />

            <LanguagesSection languages={languages} title={t("languagesTitle")} />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm">
            📞 {contact.phone}
          </a>
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white transition-colors text-sm"
          >
            <IconWhatsApp className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
