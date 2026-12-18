import type { Metadata } from "next";
import { getAllCourses } from "@/lib/courses";
import { DashboardClient } from "@/components/course/DashboardClient";

export const metadata: Metadata = {
  title: "學習儀表板",
  description: "檢視你的 FinTech 金融科技課程完課進度與學習統計。",
};

export default function DashboardPage() {
  const courses = getAllCourses();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
          Dashboard
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          我的學習儀表板
        </h1>
      </div>

      <DashboardClient courses={courses} />
    </main>
  );
}
