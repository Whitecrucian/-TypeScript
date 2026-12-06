import {
  groupBy,
  type Course,
  type EnrollmentRequest,
} from "./groupBy";

const courses: readonly Course[] = [
  { id: "react", title: "React-интерфейсы", category: "frontend", seats: 12, version: 1 },
  { id: "typescript", title: "Типизация данных", category: "frontend", seats: 0, version: 1 },
  { id: "next", title: "Серверный rendering", category: "fullstack", seats: 8, version: 1 },
  { id: "testing", title: "Проверка поведения UI", category: "quality", seats: 5, version: 1 },
];

const requests: readonly EnrollmentRequest[] = [
  { id: "req-1", status: "new" },
  { id: "req-2", status: "approved" },
  { id: "req-3", status: "new" },
  { id: "req-4", status: "rejected" },
];

const emptyCourses: readonly Course[] = [];

export default function App() {
  const coursesByCategory: Record<string, Course[]> = groupBy<Course>(
    courses,
    (course) => course.category
  );

  const requestsByStatus: Record<string, EnrollmentRequest[]> = groupBy<EnrollmentRequest>(
    requests,
    (request) => request.status
  );

  const groupedEmpty: Record<string, Course[]> = groupBy<Course>(
    emptyCourses,
    (course) => course.category
  );

  return (
    <main>
      <h1>04. Generic-функция groupBy&lt;T&gt;</h1>

      <section>
        <h2>Курсы по категории (frontend / fullstack / quality)</h2>
        {Object.entries(coursesByCategory).map(([categoryKey, group]) => (
          <div key={categoryKey}>
            <h3>
              {categoryKey} ({group.length})
            </h3>
            <ul>
              {group.map((course) => (
                <li key={course.id}>
                  {course.title} — мест: {course.seats}, v{course.version}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Заявки по статусу</h2>
        {Object.entries(requestsByStatus).map(([statusKey, group]) => (
          <div key={statusKey}>
            <h3>
              {statusKey} ({group.length})
            </h3>
            <ul>
              {group.map((req) => (
                <li key={req.id}>
                  {req.id}: {req.status}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Проверка пустого массива</h2>
        <p>Ключей в объекте результата: {Object.keys(groupedEmpty).length}</p>
      </section>
    </main>
  );
}