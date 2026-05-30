import type { Course } from "../types/college.types";

interface CoursesSectionProps {
  courses: Course[];
}

export default function CoursesSection({
  courses,
}: CoursesSectionProps) {
  return (
    <section className="rounded-xl border bg-white p-6">
      <h2 className="mb-4 text-2xl font-bold">
        Courses
      </h2>

      <div className="space-y-4">
        {courses.map((course: Course) => (
          <div
            key={course.id}
            className="rounded-lg border p-4"
          >
            <h3 className="font-semibold">
              {course.name}
            </h3>

            <p className="text-sm text-gray-600">
              Duration: {course.duration}
            </p>

            <p className="text-sm text-gray-600">
              Fees: ₹
              {course.fees.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}