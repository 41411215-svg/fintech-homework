import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { ArrowLeft, ArrowRight, ChevronRight, Clock } from "lucide-react";
import { getAllLessonParams, getLessonDetail } from "@/lib/courses";
import { renderMdxContent } from "@/lib/mdx";
import { mdxComponents } from "@/components/mdx";
import { LessonSidebar } from "@/components/course/LessonSidebar";
import { CompleteLessonButton } from "@/components/course/CompleteLessonButton";

export function generateStaticParams() {
  return getAllLessonParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}) {
  const { courseSlug, lessonSlug } = await params;
  const detail = getLessonDetail(courseSlug, lessonSlug);
  if (!detail) return { title: "找不到單元" };
  return {
    title: `${detail.lesson.title} | ${detail.course.title}`,
    description: detail.frontmatter.description ?? detail.lesson.summary,
  };
}

async function CachedMdxArticle({ source }: { source: string }) {
  "use cache";
  cacheLife("max");
  return await renderMdxContent(source, mdxComponents);
}

async function LessonContent({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}) {
  const { courseSlug, lessonSlug } = await params;
  const detail = getLessonDetail(courseSlug, lessonSlug);

  if (!detail) {
    notFound();
  }

  const { course, lesson, content, frontmatter, prevLesson, nextLesson } =
    detail;

  return (
    <>
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
        <Link href="/courses" className="hover:text-zinc-900 dark:hover:text-zinc-100">
          課程總覽
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/courses/${course.slug}`}
          className="hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          {course.title}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-zinc-800 dark:text-zinc-200">
          第 {lesson.order} 課
        </span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* Sidebar */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <LessonSidebar course={course} currentLessonSlug={lesson.slug} />
        </div>

        {/* Main Lesson Article */}
        <article className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/70">
          <header className="mb-8 border-b border-zinc-100 pb-6 dark:border-zinc-800">
            <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                第 {lesson.order} 單元
              </span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <Clock className="h-3.5 w-3.5" />
                約 {lesson.durationMinutes} 分鐘
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              {frontmatter.title ?? lesson.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {frontmatter.description ?? lesson.summary}
            </p>
          </header>

          <div className="prose prose-zinc max-w-none prose-headings:scroll-mt-24 prose-headings:font-bold prose-a:text-emerald-600 prose-code:rounded prose-code:bg-zinc-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none dark:prose-invert dark:prose-a:text-emerald-400 dark:prose-code:bg-zinc-800">
            <CachedMdxArticle source={content} />
          </div>

          <div className="mt-10 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <CompleteLessonButton
              courseSlug={course.slug}
              lessonSlug={lesson.slug}
            />
          </div>

          <div className="mt-8 grid gap-3 border-t border-zinc-100 pt-6 sm:grid-cols-2 dark:border-zinc-800">
            {prevLesson ? (
              <Link
                href={`/courses/${course.slug}/${prevLesson.slug}`}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 p-4 text-left transition hover:border-emerald-400 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-emerald-500/50 dark:hover:bg-zinc-900"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-500" />
                <div className="min-w-0">
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    上一課
                  </p>
                  <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {prevLesson.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <Link
                href={`/courses/${course.slug}/${nextLesson.slug}`}
                className="flex items-center justify-end gap-3 rounded-xl border border-zinc-200 p-4 text-right transition hover:border-emerald-400 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-emerald-500/50 dark:hover:bg-zinc-900"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    下一課
                  </p>
                  <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {nextLesson.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-zinc-500" />
              </Link>
            ) : (
              <Link
                href="/dashboard"
                className="flex items-center justify-end gap-3 rounded-xl border border-emerald-500/30 bg-emerald-50/70 p-4 text-right transition hover:bg-emerald-100/70 dark:bg-emerald-950/30 dark:hover:bg-emerald-950/50"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                    已完成本系列最後一課
                  </p>
                  <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-100">
                    前往學習儀表板檢視成果
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              </Link>
            )}
          </div>
        </article>
      </div>
    </>
  );
}

export default function LessonPage({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
            載入課程單元內容中...
          </div>
        }
      >
        <LessonContent params={params} />
      </Suspense>
    </main>
  );
}
