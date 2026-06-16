// تذييل الموقع
"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/constants";
import { IconWhatsApp, IconLinkedIn, IconEmail } from "./Icons";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  const socialLinks = [
    { href: SOCIAL_LINKS.whatsapp, label: "WhatsApp", Icon: IconWhatsApp },
    { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", Icon: IconLinkedIn },
    { href: `mailto:${SOCIAL_LINKS.email}`, label: "Email", Icon: IconEmail },
  ];

  return (
    <footer className="border-t bg-slate-50 dark:bg-slate-950/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-right">
            <Link href="/" className="text-lg font-bold text-primary-600 dark:text-primary-400">
              A.M
            </Link>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t("tagline")}</p>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-6 pt-6 border-t text-center text-sm text-slate-500 dark:text-slate-400">
          &copy; {year} Abdelrahman Mohy El Dein. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
