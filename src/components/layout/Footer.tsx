export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200/80 bg-zinc-50/70 py-8 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 dark:text-zinc-400">
        <div>
          <p className="font-semibold text-zinc-700 dark:text-zinc-300">
            作業 · FinTech 金融科技知識教學平台
          </p>
          <p className="mt-1">
            採用 Next.js App Router + MDX 互動教材 + Supabase 進度追蹤，專為 Vercel 部署優化。
          </p>
        </div>
        <p className="text-[11px] opacity-80">
          僅供金融科技教育與學習示範用途，不構成任何投資建議。
        </p>
      </div>
    </footer>
  );
}
