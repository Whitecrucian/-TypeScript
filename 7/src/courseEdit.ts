export type CourseCategory = "frontend" | "fullstack" | "quality";

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

export type CoursePreview = Pick<Course, "id" | "title" | "category" | "seats">;

export type CourseEdit = Partial<Pick<Course, "title" | "seats">>;

export function applyEdit(
  course: Readonly<Course>,
  edit: Readonly<CourseEdit>
): Course {
  return {
    ...course,
    ...(edit.title !== undefined ? { title: edit.title } : {}),
    ...(edit.seats !== undefined ? { seats: edit.seats } : {}),
  };
}

export function toCoursePreview(course: Readonly<Course>): CoursePreview {
  return {
    id: course.id,
    title: course.title,
    category: course.category,
    seats: course.seats,
  };
}