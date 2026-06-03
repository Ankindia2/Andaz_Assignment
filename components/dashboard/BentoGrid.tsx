"use client";

import type { Course } from "@/types/course";
import { ActivityTile } from "./ActivityTile";
import { CourseCard } from "./CourseCard";
import { ErrorState } from "./ErrorState";
import { HeroTile } from "./HeroTile";
import { MotionContainer, MotionItem } from "./MotionContainer";

type BentoGridProps = {
  courses: Course[];
  error?: string;
};

export function BentoGrid({ courses, error }: BentoGridProps) {
  return (
    <MotionContainer className="grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <HeroTile />

      {error ? (
        <MotionItem className="lg:col-span-2">
          <ErrorState message={error} />
        </MotionItem>
      ) : null}

      {!error && courses.length === 0 ? (
        <MotionItem className="lg:col-span-2">
          <ErrorState
            title="No courses yet"
            message="The courses table is connected, but there are no rows to show. Add seed data in Supabase to populate the dashboard."
          />
        </MotionItem>
      ) : null}

      {courses.map((course) => (
        <CourseCard course={course} key={course.id} />
      ))}

      <ActivityTile />
    </MotionContainer>
  );
}
