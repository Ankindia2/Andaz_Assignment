import { createClient } from "@supabase/supabase-js";
import type { Course } from "@/types/course";

type CoursesResult = {
  courses: Course[];
  error?: string;
};

const COURSE_COLUMNS = "id,title,progress,icon_name,created_at";

export async function getCourses(): Promise<CoursesResult> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      courses: [],
      error:
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your local environment."
    };
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });

  const { data, error } = await supabase
    .from("courses")
    .select(COURSE_COLUMNS)
    .returns<Course[]>()
    .order("created_at", { ascending: false });

  if (error) {
    return {
      courses: [],
      error: `Unable to load courses: ${error.message}`
    };
  }

  return {
    courses: (data ?? []).map((course) => ({
      id: course.id,
      title: course.title,
      icon_name: course.icon_name,
      created_at: course.created_at,
      progress: clampProgress(course.progress)
    }))
  };
}

function clampProgress(progress: number | null): number {
  if (typeof progress !== "number" || Number.isNaN(progress)) {
    return 0;
  }

  return Math.min(100, Math.max(0, Math.round(progress)));
}
