import { useEffect, useState } from "react";
import { CourseEditor } from "./CourseEditor";
import { CoursesTable } from "./CoursesTable";
import { validateCourses, type Course } from "./dashboardContracts";

type FixtureMode = "valid" | "empty" | "invalid";

const VALID_FIXTURE_JSON: unknown = [
  { id: "react", title: "React-интерфейсы", category: "frontend", seats: 12, version: 1 },
  { id: "typescript", title: "Типизация данных", category: "frontend", seats: 0, version: 1 },
  { id: "next", title: "Серверный rendering", category: "fullstack", seats: 8, version: 1 },
  { id: "testing", title: "Проверка поведения UI", category: "quality", seats: 5, version: 1 },
];

const EMPTY_FIXTURE_JSON: unknown = [];

const INVALID_FIXTURE_JSON: unknown = [
  { id: "broken", title: null, category: "frontend", seats: "many", version: 1 },
  { id: 12, title: "Неверный id", category: "quality", seats: -1, version: 0 },
];

function getFixtureByMode(mode: FixtureMode): unknown {
  if (mode === "empty") {
    return EMPTY_FIXTURE_JSON;
  }
  if (mode === "invalid") {
    return INVALID_FIXTURE_JSON;
  }
  return VALID_FIXTURE_JSON;
}

export default function App() {
  const [fixtureMode, setFixtureMode] = useState<FixtureMode>("valid");
  const [courses, setCourses] = useState<readonly Course[]>([]);
  const [loadError, setLoadError] = useState<{ path: string; message: string } | null>(
    null
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const rawInput: unknown = getFixtureByMode(fixtureMode);
    const checked = validateCourses(rawInput);

    if (!checked.ok) {
      setCourses([]);
      setSelectedId(null);
      setLoadError({ path: checked.path, message: checked.message });
      return;
    }

    setLoadError(null);
    setCourses(checked.data);
    setSelectedId(checked.data[0]?.id ?? null);
  }, [fixtureMode]);

  const selectedCourse = courses.find((item) => item.id === selectedId) ?? null;

  function handleSaveCourse(updated: Course): void {
    setCourses((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  }

  return (
    <main>
      <h1>10. Контракты типизированного dashboard</h1>

      <section>
        <h2>Переключение локальных fixtures</h2>
        <button type="button" onClick={() => setFixtureMode("valid")}>
          Валидный набор (courses.json)
        </button>{" "}
        <button type="button" onClick={() => setFixtureMode("empty")}>
          Пустой набор ([])
        </button>{" "}
        <button type="button" onClick={() => setFixtureMode("invalid")}>
          Повреждённый набор (invalid-courses.json)
        </button>
      </section>

      <section>
        <h2>Состояние загрузки и таблица</h2>
        {loadError ? (
          <p role="alert">
            Ошибка загрузки данных — путь <code>{loadError.path}</code>: {loadError.message}
          </p>
        ) : (
          <CoursesTable
            rows={courses}
            selectedId={selectedId}
            onSelectRow={(id) => setSelectedId(id)}
          />
        )}
      </section>

      {selectedCourse && (
        <section>
          <h2>Редактирование курса: {selectedCourse.id}</h2>
          <CourseEditor course={selectedCourse} onSave={handleSaveCourse} />
        </section>
      )}
    </main>
  );
}