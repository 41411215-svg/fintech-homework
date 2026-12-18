import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface LessonSummary {
  slug: string;
  title: string;
  durationMinutes: number;
  summary: string;
  order: number;
}

export interface Course {
  slug: string;
  title: string;
  description: string;
  level: string;
  estimatedHours: number;
  tags: string[];
  accentColor: "emerald" | "indigo";
  lessons: LessonSummary[];
}

export interface LessonDetail {
  course: Course;
  lesson: LessonSummary;
  content: string;
  frontmatter: {
    title?: string;
    description?: string;
    order?: number;
  };
  prevLesson: LessonSummary | null;
  nextLesson: LessonSummary | null;
}

const COURSES_DIR = path.join(process.cwd(), "content", "courses");

export function getAllCourses(): Course[] {
  if (!fs.existsSync(COURSES_DIR)) return [];

  const entries = fs.readdirSync(COURSES_DIR, { withFileTypes: true });
  const courses: Course[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const metaPath = path.join(COURSES_DIR, entry.name, "course.json");
    if (!fs.existsSync(metaPath)) continue;

    const raw = fs.readFileSync(metaPath, "utf-8");
    const parsed = JSON.parse(raw) as Omit<Course, "lessons"> & {
      lessons: Array<Omit<LessonSummary, "order">>;
    };

    courses.push({
      ...parsed,
      lessons: parsed.lessons.map((lesson, idx) => ({
        ...lesson,
        order: idx + 1,
      })),
    });
  }

  // Keep foundational course first
  return courses.sort((a, b) => {
    if (a.slug === "fintech-foundations") return -1;
    if (b.slug === "fintech-foundations") return 1;
    return a.title.localeCompare(b.title, "zh-Hant");
  });
}

export function getCourseBySlug(courseSlug: string): Course | null {
  const courses = getAllCourses();
  return courses.find((c) => c.slug === courseSlug) ?? null;
}

export function getLessonDetail(
  courseSlug: string,
  lessonSlug: string
): LessonDetail | null {
  const course = getCourseBySlug(courseSlug);
  if (!course) return null;

  const lessonIndex = course.lessons.findIndex((l) => l.slug === lessonSlug);
  if (lessonIndex === -1) return null;

  const lesson = course.lessons[lessonIndex];
  const mdxPath = path.join(COURSES_DIR, courseSlug, `${lessonSlug}.mdx`);
  if (!fs.existsSync(mdxPath)) return null;

  const rawFile = fs.readFileSync(mdxPath, "utf-8");
  const { content, data } = matter(rawFile);

  return {
    course,
    lesson,
    content,
    frontmatter: data as LessonDetail["frontmatter"],
    prevLesson: lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null,
    nextLesson:
      lessonIndex < course.lessons.length - 1
        ? course.lessons[lessonIndex + 1]
        : null,
  };
}

export function getAllLessonParams(): Array<{
  courseSlug: string;
  lessonSlug: string;
}> {
  const courses = getAllCourses();
  const params: Array<{ courseSlug: string; lessonSlug: string }> = [];

  for (const course of courses) {
    for (const lesson of course.lessons) {
      params.push({
        courseSlug: course.slug,
        lessonSlug: lesson.slug,
      });
    }
  }

  return params;
}
