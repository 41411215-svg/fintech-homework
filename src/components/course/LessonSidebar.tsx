"use client";

import Link from "next/link";
import { CheckCircle2, Clock, PlayCircle } from "lucide-react";
import type { Course } from "@/lib/courses";
import { useProgress } from "./ProgressProvider";

interface LessonSidebarProps {
  course: Course;
  currentLessonSlug: string;
}

export function LessonSidebar({
  course,
  currentLessonSlug,
}: LessonSidebarProps) {
  const { isCompleted } = useProgress();

  const completedCount = course.lessons.filter((l) =>
    isCompleted(course.slug, l.slug)
  ).length;
  const pct =
    course.lessons.length > 0
      ? Math.round((completedCount / course.lessons.length) * 100)
      : 0;

  return (
    <aside className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
      <div className="mb-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
        <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
          課程章節目錄
        </p>
        <Link
          href={`/courses/${course.slug}`}
          className="mt-1 block text-base font-bold text-zinc-900 hover:text-emerald-600 dark:text-zinc-100 dark:hover:text-emerald-400"
        >
          {course.title}
        </Link>

        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>完課進度</span>
            <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">
              {completedCount}/{course.lessons.length} ({pct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <nav className="space-y-1.5">
        {course.lessons.map((lesson) => {
          const active = lesson.slug === currentLessonSlug;
          const done = isCompleted(course.slug, lesson.slug);

          return (
            <Link
              key={lesson.slug}
              href={`/courses/${course.slug}/${lesson.slug}`}
              className={`flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-emerald-50 font-semibold text-emerald-950 ring-1 ring-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-100"
                  : "text-zinc-700 hover:bg-zinc-100/80 dark:text-zinc-300 dark:hover:bg-zinc-800/70"
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ) : active ? (
                  <PlayCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full border border-zinc-300 text-[10px] font-medium text-zinc-500 dark:border-zinc-700">
                    {lesson.order}
                  </span>
                )}
              </span>

              <div className="min-w-0 flex-1">
                <p className="leading-snug">{lesson.title}</p>
                <p className="mt-1 flex items-center gap-1 text-xs font-normal text-zinc-500 dark:text-zinc-400">
                  <Clock className="h-3 w-3" />
                  <span>約 {lesson.durationMinutes} 分鐘</span>
                </p>
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
