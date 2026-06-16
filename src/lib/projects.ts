// مصفوفة المشاريع المعروضة في صفحة المشاريع
// أضف مشروع جديد بإضافة كائن جديد في هذه المصفوفة
import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Smart Antenna",
    description: "مشروع التخرج: الهوائي الذكي - يهدف إلى الحفاظ على القدرة المفقودة من الهوائي وتوزيعها بذكاء على المستخدمين باستخدام MATLAB و Arduino.",
    tags: ["MATLAB", "Arduino", "AI"],
    image: "/images/smart-antenna.jpg",
  },
  {
    id: 2,
    title: "Web Portfolio",
    description: "موقع شخصي لعرض المشاريع والسيرة الذاتية مع دعم الوضع الليلي والترجمة بين العربية والإنجليزية.",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    image: "/images/portfolio.jpg",
  },
  {
    id: 3,
    title: "CNC",
    description: "مشروع CNC باستخدام CAD و CAM",
    tags: ["CAD", "CAM"],
    image: "/images/CNC Smart Antenna .jpg",
    video: "/videos/CNC Smart Antenna .mp4",
  },
  {
    id: 4,
    title: "Smart City",
    description: "يتم إدارة كل شيء عبر غرفة تحكم مركزية رئيسية (برمجيات إدارة المدينة) تُمكّن المسؤولين من مراقبة الخدمات، والتحكم في الإضاءة، والمياه، والطاقة، والتدخل الفوري في حالات الطوارئ بضغطة زر.",
    tags: ["Arduino", "AI"],
    image: "/images/Smart City.jpg",
    video: "/videos/Smart City.mp4",
  },
  {
    id: 5,
    title: "Smart Antenna (CST)",
    description: "مشروع التخرج: الهوائي الذكي باستخدام CST و Arduino - يهدف إلى الحفاظ على القدرة المفقودة من الهوائي وتوزيعها بذكاء على المستخدمين.",
    tags: ["Arduino", "AI", "CST"],
    image: "/images/Smart Antenna.jpg",
    video: "/videos/Smart Antenna.mp4",
  },
  {
    id: 6,
    title: "Smart Switches",
    description: "هي واحدة من أهم وأسهل الخطوات لتحويل منزلك أو غرفتك إلى بيئة ذكية، حيث تتيح لك التحكم في الإضاءة والمراوح عن بُعد عبر الهاتف أو الأوامر الصوتية، دون الحاجة لتغيير اللمبات نفسها.",
    tags: ["Arduino", "ESP32", "AI"],
    image: "/images/smart swtsh.jpg",
    video: "/videos/Smart swtsh.mp4",
  },
];
