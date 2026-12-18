"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { useProgress } from "./ProgressProvider";

interface CompleteLessonButtonProps {
  courseSlug: string;
  lessonSlug: string;
}

export function CompleteLessonButton({
  courseSlug,
  lessonSlug,
}: CompleteLessonButtonProps) {
  const { isCompleted, toggleLesson, user } = useProgress();
  const [pending, setPending] = useState(false);

  const completed = isCompleted(courseSlug, lessonSlug);

  async function handleClick() {
    setPending(true);
    try {
      await toggleLesson(courseSlug, lessonSlug);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-xs text-zinc-500 dark:text-zinc-400">
        {user
          ? `已登入 (${user.name}) · 進度將自動同步至 Supabase 雲端`
          : "本機試用模式 · 進度已保存在目前瀏覽器（登入後可雲端同步）"}
      </div>
      <button
        type="button"
        disabled={pending}
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
          completed
            ? "border border-emerald-500/40 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950"
            : "bg-emerald-600 text-white shadow-sm hover:bg-emerald-500"
        }`}
      >
        {completed ? (
          <>
            <CheckCircle2 className="h-4 w-4" />
            <span>已完成本單元</span>
          </>
        ) : (
          <>
            <Circle className="h-4 w-4" />
            <span>標記為已完成</span>
          </>
        )}
      </button>
    </div>
  );
}
