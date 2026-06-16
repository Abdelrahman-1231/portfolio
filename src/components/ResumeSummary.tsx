// مكون الهدف المهني - ملخص السيرة الذاتية
type Props = { summary: string; summaryTitle: string };

export default function ResumeSummary({ summary, summaryTitle }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        🎯 {summaryTitle}
      </h2>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{summary}</p>
    </div>
  );
}
