import { useState } from "react";
import { CourseCard, type Course } from "./CourseCard";

const courses: Course[] = [
  { id: "react", title: "React-интерфейсы", category: "frontend", seats: 12, version: 1 },
  { id: "typescript", title: "Типизация данных", category: "frontend", seats: 0, version: 1 },
  { id: "next", title: "Серверный rendering", category: "fullstack", seats: 8, version: 1 },
  { id: "testing", title: "Проверка поведения UI", category: "quality", seats: 5, version: 1 },
];

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function handleSelectCourse(id: string): void {
    setSelectedId(id);
  }

  return (
    <main>
      <h1>Карточка курса</h1>
      <p>Выбранный ID: {selectedId ?? "не выбран"}</p>

      <CourseCard
        course={courses[0]}
        selectedId={selectedId}
        onSelect={handleSelectCourse}
      />

      {/* @ts-expect-error selectedId должен быть string | null, а передан number */}
      <CourseCard course={courses[1]} selectedId={123} onSelect={handleSelectCourse} />
    </main>
  );
}