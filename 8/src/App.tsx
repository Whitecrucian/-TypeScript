import { validateCourses, type Course } from "./validateCourses";

const validCoursesInput: unknown = [
  { id: "react", title: "React-интерфейсы", category: "frontend", seats: 12, version: 1 },
  { id: "typescript", title: "Типизация данных", category: "frontend", seats: 0, version: 1 },
  { id: "next", title: "Серверный rendering", category: "fullstack", seats: 8, version: 1 },
  { id: "testing", title: "Проверка поведения UI", category: "quality", seats: 5, version: 1 },
];

const invalidCoursesInput: unknown = [
  { id: "broken", title: null, category: "frontend", seats: "many", version: 1 },
  { id: 12, title: "Неверный id", category: "quality", seats: -1, version: 0 },
];

function ValidCatalog({ courses }: { courses: readonly Course[] }) {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          <strong>{course.title}</strong> ({course.category}) — мест: {course.seats}, v
          {course.version}
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const validResult = validateCourses(validCoursesInput);
  const invalidResult = validateCourses(invalidCoursesInput);

  return (
    <main>
      <h1>08. Runtime-проверка внешних данных</h1>

      <section>
        <h2>Проверка корректного набора (courses.json)</h2>
        {validResult.ok ? (
          <ValidCatalog courses={validResult.data} />
        ) : (
          <p role="alert">
            Ошибка в {validResult.path}: {validResult.message}
          </p>
        )}
      </section>

      <section>
        <h2>Проверка повреждённого набора (invalid-courses.json)</h2>
        {invalidResult.ok ? (
          <ValidCatalog courses={invalidResult.data} />
        ) : (
          <p role="alert">
            Невалидные данные отклонены. Первая ошибка — поле <code>{invalidResult.path}</code>:{" "}
            {invalidResult.message}
          </p>
        )}
      </section>
    </main>
  );
}