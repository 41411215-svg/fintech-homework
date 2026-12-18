import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({
      configured: false,
      authenticated: false,
      completed: [] as string[],
    });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({
      configured: true,
      authenticated: false,
      completed: [] as string[],
    });
  }

  const { data, error } = await supabase
    .from("lesson_progress")
    .select("course_slug, lesson_slug")
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  const completed = (data ?? []).map(
    (row) => `${row.course_slug}/${row.lesson_slug}`
  );

  return NextResponse.json({
    configured: true,
    authenticated: true,
    user: {
      id: user.id,
      email: user.email,
      name:
        user.user_metadata?.full_name ??
        user.email?.split("@")[0] ??
        "學習者",
    },
    completed,
  });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    courseSlug?: string;
    lessonSlug?: string;
    completed?: boolean;
  } | null;

  if (!body?.courseSlug || !body?.lessonSlug) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "local" });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ ok: true, mode: "local" });
  }

  if (body.completed) {
    const { error } = await supabase.from("lesson_progress").upsert(
      {
        user_id: user.id,
        course_slug: body.courseSlug,
        lesson_slug: body.lessonSlug,
      },
      { onConflict: "user_id,course_slug,lesson_slug" }
    );

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  } else {
    const { error } = await supabase
      .from("lesson_progress")
      .delete()
      .eq("user_id", user.id)
      .eq("course_slug", body.courseSlug)
      .eq("lesson_slug", body.lessonSlug);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true, mode: "supabase" });
}
