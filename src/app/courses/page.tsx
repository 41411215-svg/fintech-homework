import type { Metadata } from "next";
import { getAllCourses } from "@/lib/courses";
import { CourseCard } from "@/components/course/CourseCard";

export const metadata: Metadata = {
  title: "課程總覽",
  description: "瀏覽所有金融科技知識教學課程與章節進度。",
};

export default function CoursesPage() {
  const courses = getAllCourses();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
          課程總覽
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
          金融科技知識系列課程
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          每堂課皆內建重點觀念提示、程式範例與隨堂測驗。完成單元後點擊「標記為已完成」，即可即時追蹤學習達成率。
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {courses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </main>
  );
}
