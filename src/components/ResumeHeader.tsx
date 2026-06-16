// رأس السيرة الذاتية - الصورة الشخصية والاسم وبيانات التواصل
import { PROFILE, SOCIAL_LINKS } from "@/lib/constants";
import type { Contact } from "@/lib/types";

type Props = { contact: Contact };

export default function ResumeHeader({ contact }: Props) {
  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-primary-950 p-6 md:p-8 text-white">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 ring-4 ring-white/30">
          <img
            src={PROFILE.imagePath}
            alt={PROFILE.name}
            className="w-full h-full rounded-full object-cover"
            onError={(e) => {
              const el = e.target as HTMLImageElement;
              el.style.display = "none";
              el.parentElement!.classList.add("text-white", "text-3xl", "font-bold");
              el.parentElement!.textContent = PROFILE.initials;
            }}
          />
        </div>
        <div className="text-center md:text-right">
          <h1 className="text-2xl md:text-3xl font-bold">{PROFILE.name}</h1>
          <p className="text-primary-100 text-lg mt-1">{PROFILE.nameEn} | Electronics and Communications Engineer</p>
          <div className="flex flex-wrap gap-3 mt-3 justify-center md:justify-start text-sm text-primary-100">
            <span className="inline-flex items-center gap-1">📞 {contact.phone}</span>
            <span className="inline-flex items-center gap-1">✉️ {contact.email}</span>
            <span className="inline-flex items-center gap-1">📍 {contact.location}</span>
          </div>
          <div className="mt-3">
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-primary-100 underline hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
