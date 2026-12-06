export type CourseCategory = "frontend" | "fullstack" | "quality";

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

export interface CourseCardProps {
  course: Course;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function CourseCard({ course, selectedId, onSelect }: CourseCardProps) {
  const isSelected = selectedId === course.id;

  return (
    <article>
      <h3>{course.title}</h3>
      <p>ID: {course.id}</p>
      <p>Категория: {course.category}</p>
      <p>Свободных мест: {course.seats}</p>
      <p>Версия: {course.version}</p>
      <button type="button" onClick={() => onSelect(course.id)}>
        {isSelected ? "Выбрано" : "Выбрать"}
      </button>
    </article>
  );
}