import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { getAllCourses, getCourseBySlug } from "@/lib/courses";
import { CourseLessonsChecklist } from "@/components/course/CourseLessonsChecklist";

export function generateStaticParams() {
  return getAllCourses().map((course) => ({
    courseSlug: course.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);
  if (!course) return { title: "找不到課程" };
  return {
    title: course.title,
    description: course.description,
  };
}

async function CourseDetailContent({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);

  if (!course) {
    notFound();
  }

  return (
    <>
      <header className="mb-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/75">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-50 px-3 py-1 font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
            <BookOpen className="h-3.5 w-3.5" />
            {course.lessons.length} 個學習單元
          </span>
          <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
            <Clock className="h-3.5 w-3.5" />
            預估 {course.estimatedHours} 小時
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
          {course.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          {course.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <CourseLessonsChecklist course={course} />
    </>
  );
}

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        href="/courses"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>返回課程總覽</span>
      </Link>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
            載入課程大綱中...
          </div>
        }
      >
        <CourseDetailContent params={params} />
      </Suspense>
    </main>
  );
}
