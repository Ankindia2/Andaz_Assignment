import { Dashboard } from "@/components/dashboard/Dashboard";
import { getCourses } from "@/lib/courses";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { courses, error } = await getCourses();

  return <Dashboard courses={courses} error={error} />;
}
