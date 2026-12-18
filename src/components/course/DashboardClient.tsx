"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookCheck,
  CheckCircle2,
  Cloud,
  HardDrive,
} from "lucide-react";
import type { Course } from "@/lib/courses";
import { useProgress } from "./ProgressProvider";

export function DashboardClient({ courses }: { courses: Course[] }) {
  const { isCompleted, user, supabaseConfigured } = useProgress();

  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = courses.reduce(
    (sum, c) =>
      sum + c.lessons.filter((l) => isCompleted(c.slug, l.slug)).length,
    0
  );
  const overallPct =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Sync Mode Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900/75">
        <div className="flex items-start gap-3">
          {user ? (
            <Cloud className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <HardDrive className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
          )}
          <div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {user
                ? `雲端同步中 · 歡迎回來，${user.name}`
                : "目前為「本機瀏覽器儲存模式」"}
            </p>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {user
                ? "你的完課紀錄與隨堂測驗皆已保存於 Supabase PostgreSQL。"
                : supabaseConfigured
                  ? "登入帳號即可將學習進度同步到雲端，跨裝置接著學習。"
                  : "目前尚未填入 Supabase 環境變數，進度暫存於本機瀏覽器；之後填入 .env.local 即可無縫切換雲端同步。"}
            </p>
          </div>
        </div>

        {!user ? (
          <Link
            href="/login"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {supabaseConfigured ? "立即登入" : "查看 Supabase 設定方式"}
          </Link>
        ) : null}
      </div>

      {/* Overview Metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              總體完課進度
            </span>
            <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-zinc-900 dark:text-zinc-50">
            {overallPct}%
          </p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              已完成單元數
            </span>
            <BookCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-extrabold text-zinc-900 dark:text-zinc-50">
            {completedLessons}
            <span className="ml-1 text-base font-medium text-zinc-400">
              / {totalLessons}
            </span>
          </p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            涵蓋 {courses.length} 門金融科技主軸課程
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              學習狀態
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 text-xl font-bold text-zinc-900 dark:text-zinc-50">
            {completedLessons === 0
              ? "準備啟程"
              : completedLessons === totalLessons
                ? "全數通關！"
                : "穩步推進中"}
          </p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            {completedLessons === totalLessons
              ? "你已完成目前所有 FinTech 單元。"
              : "建議每天完成 1 堂課＋隨堂測驗。"}
          </p>
        </div>
      </div>

      {/* Per Course Breakdown */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          各課程詳細進度
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {courses.map((course) => {
            const doneCount = course.lessons.filter((l) =>
              isCompleted(course.slug, l.slug)
            ).length;
            const pct =
              course.lessons.length > 0
                ? Math.round((doneCount / course.lessons.length) * 100)
                : 0;
            const nextLesson =
              course.lessons.find((l) => !isCompleted(course.slug, l.slug)) ??
              course.lessons[0];

            return (
              <div
                key={course.slug}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {course.title}
                  </h3>
                  <span className="shrink-0 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {pct}%
                  </span>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <ul className="mt-4 space-y-2">
                  {course.lessons.map((lesson) => {
                    const done = isCompleted(course.slug, lesson.slug);
                    return (
                      <li key={lesson.slug}>
                        <Link
                          href={`/courses/${course.slug}/${lesson.slug}`}
                          className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-xs transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                          <span className="flex items-center gap-2 truncate text-zinc-700 dark:text-zinc-300">
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                done
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-zinc-300 dark:text-zinc-700"
                              }`}
                            />
                            <span className="truncate">{lesson.title}</span>
                          </span>
                          <span className="shrink-0 text-[11px] text-zinc-400">
                            {done ? "已完成" : "未完成"}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {nextLesson ? (
                  <Link
                    href={`/courses/${course.slug}/${nextLesson.slug}`}
                    className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70"
                  >
                    <span>
                      {doneCount === course.lessons.length
                        ? "重新複習課程"
                        : `前往：${nextLesson.title}`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
