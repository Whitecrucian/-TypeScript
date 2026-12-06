import { useState } from "react";
import { CourseEditForm } from "./CourseEditForm";
import type { Course } from "./courseForm";

const initialCourses: readonly Course[] = [
  { id: "react", title: "React-интерфейсы", category: "frontend", seats: 12, version: 1 },
  { id: "typescript", title: "Типизация данных", category: "frontend", seats: 0, version: 1 },
  { id: "next", title: "Серверный rendering", category: "fullstack", seats: 8, version: 1 },
  { id: "testing", title: "Проверка поведения UI", category: "quality", seats: 5, version: 1 },
];

export default function App() {
  const [courses, setCourses] = useState<readonly Course[]>(initialCourses);
  const [selectedId, setSelectedId] = useState<string>(initialCourses[0].id);

  const activeCourse = courses.find((item) => item.id === selectedId) ?? courses[0];

  function handleSaveCourse(updated: Course): void {
    setCourses((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  }

  return (
    <main>
      <h1>09. Типизированная форма редактирования</h1>

      <section>
        <h2>Курсы</h2>
        <ul>
          {courses.map((item) => (
            <li key={item.id}>
              <strong>{item.title}</strong> ({item.category}) — мест: {item.seats}, v{item.version}{" "}
              <button type="button" onClick={() => setSelectedId(item.id)}>
                {item.id === activeCourse.id ? "Выбран" : "Редактировать"}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Редактирование: {activeCourse.id}</h2>
        <CourseEditForm course={activeCourse} onSave={handleSaveCourse} />
      </section>
    </main>
  );
}