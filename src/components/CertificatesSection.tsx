// مقطع الشهادات
import type { Certificate } from "@/lib/types";

type Props = { certificates: Certificate[]; title: string };

export default function CertificatesSection({ certificates, title }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        🏅 {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certificates.map((cert, idx) => (
          <div key={idx} className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <h3 className="font-semibold text-slate-900 dark:text-white">{cert.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{cert.institution} | {cert.year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
