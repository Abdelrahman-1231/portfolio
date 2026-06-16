// الثوابت العامة للموقع - الروابط والبيانات الثابتة
import type { NavLink } from "./types";

export const ROUTES: NavLink[] = [
  { href: "/", label: "nav.home" },
  { href: "/about", label: "nav.about" },
  { href: "/projects", label: "nav.projects" },
  { href: "/resume", label: "nav.resume" },
  { href: "/certificates", label: "nav.certificates" },
  { href: "/contact", label: "nav.contact" },
];

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/201097501497",
  linkedin: "https://www.linkedin.com/in/abdelrahman-mohyeldein",
  email: "abdelrahmanmohyeldein36@gmail.com",
} as const;

export const PROFILE = {
  name: "عبدالرحمن محي الدين عبده",
  nameEn: "Abdelrahman Mohy El Dein",
  initials: "A.M",
  imagePath: "/images/profile.jpg",
} as const;
