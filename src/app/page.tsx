import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  BrainCircuit,
  CreditCard,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getAllCourses } from "@/lib/courses";
import { CourseCard } from "@/components/course/CourseCard";

const PILLARS = [
  {
    code: "A · AI",
    title: "人工智慧風控與理財",
    desc: "剖析反洗錢（AML）圖神經網路、替代性資料徵信與智能投顧再平衡策略。",
    icon: BrainCircuit,
  },
  {
    code: "B · Blockchain",
    title: "分散式帳本與穩定幣",
    desc: "看懂跨境匯款革新、法幣儲備穩定幣機制，以及批發型 / 零售型 CBDC。",
    icon: Blocks,
  },
  {
    code: "C · Clearing",
    title: "數位支付與開放銀行",
    desc: "拆解授權、清算與結算三部曲，以及 Open Banking OAuth 2.0 安全架構。",
    icon: CreditCard,
  },
  {
    code: "D · Defense",
    title: "監理科技與金融資安",
    desc: "從 eKYC 數位開戶、監理沙盒到取代簡訊 OTP 的 FIDO 無密碼安全標準。",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  const courses = getAllCourses();
  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white py-16 sm:py-24 dark:border-zinc-800/80 dark:bg-zinc-950">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-emerald-50/70 to-transparent dark:from-emerald-950/25" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>專案「作業」· 互動式金融科技知識學習平台</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl sm:leading-[1.15] dark:text-zinc-50">
              從支付清算到 AI 風控，
              <span className="text-emerald-600 dark:text-emerald-400">
                系統化掌握 FinTech 核心原理
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              結合繁體中文實務圖表、程式碼模型範例、互動式複利試算器與隨堂測驗，帶你一次打通現代金融科技背後的商業邏輯與工程架構。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/courses/fintech-foundations/01-what-is-fintech"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
              >
                <span>立即開始第一堂課</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <span>查看我的學習進度</span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-200/80 pt-6 sm:max-w-lg dark:border-zinc-800">
              <div>
                <p className="font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                  {courses.length} 門
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  主題系列課程
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                  {totalLessons} 堂
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  互動式單元教材
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                  100%
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  雲端/本機進度追蹤
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four pillars */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              核心知識地圖
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              你將學會的四大 FinTech 主軸
            </h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ code, title, desc, icon: Icon }) => (
            <div
              key={code}
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {code}
                </span>
                <Icon className="h-5 w-5 text-zinc-400" />
              </div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Course list */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              精選課程
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              選擇主題，追蹤你的學習進度
            </h2>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
          >
            查看全部課程 →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>
    </main>
  );
}
