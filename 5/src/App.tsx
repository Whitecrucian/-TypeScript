import { useState } from "react";
import { Table, type TableColumn } from "./Table";

export type CourseCategory = "frontend" | "fullstack" | "quality";

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

export type RequestStatus = "new" | "approved" | "rejected";

export interface EnrollmentRequest {
  id: string;
  status: RequestStatus;
}

const initialCourses: readonly Course[] = [
  { id: "react", title: "React-интерфейсы", category: "frontend", seats: 12, version: 1 },
  { id: "typescript", title: "Типизация данных", category: "frontend", seats: 0, version: 1 },
  { id: "next", title: "Серверный rendering", category: "fullstack", seats: 8, version: 1 },
  { id: "testing", title: "Проверка поведения UI", category: "quality", seats: 5, version: 1 },
];

const initialRequests: readonly EnrollmentRequest[] = [
  { id: "req-1", status: "new" },
  { id: "req-2", status: "approved" },
  { id: "req-3", status: "new" },
  { id: "req-4", status: "rejected" },
];

const courseColumns: readonly TableColumn<Course>[] = [
  {
    id: "id",
    title: "ID",
    render: (course) => course.id,
  },
  {
    id: "title",
    title: "Название",
    render: (course) => course.title,
  },
  {
    id: "category",
    title: "Категория",
    render: (course) => course.category,
  },
  {
    id: "seats",
    title: "Места",
    render: (course) => course.seats,
  },
  {
    id: "version",
    title: "Версия",
    render: (course) => `v${course.version}`,
  },
];

const requestColumns: readonly TableColumn<EnrollmentRequest>[] = [
  {
    id: "id",
    title: "ID заявки",
    render: (request) => request.id,
  },
  {
    id: "status",
    title: "Статус",
    render: (request) => request.status,
  },
];

function reverseRows<T>(rows: readonly T[]): T[] {
  return [...rows].reverse();
}

export default function App() {
  const [courseRows, setCourseRows] = useState<readonly Course[]>(initialCourses);
  const [requestRows, setRequestRows] = useState<readonly EnrollmentRequest[]>(initialRequests);
  const [showEmptyCourses, setShowEmptyCourses] = useState<boolean>(false);

  const visibleCourses = showEmptyCourses ? [] : courseRows;

  return (
    <main>
      <h1>05. Generic-таблица Table&lt;T&gt;</h1>

      <section>
        <h2>Таблица курсов (Course)</h2>
        <div>
          <button type="button" onClick={() => setCourseRows((prev) => reverseRows(prev))}>
            Переставить строки курсов (reverse)
          </button>{" "}
          <button
            type="button"
            onClick={() => setShowEmptyCourses((prev) => !prev)}
          >
            {showEmptyCourses ? "Показать курсы" : "Показать пустой список (empty state)"}
          </button>
        </div>

        <Table<Course>
          rows={visibleCourses}
          getRowKey={(course) => course.id}
          columns={courseColumns}
          emptyMessage="Список курсов пуст (empty state)."
        />
      </section>

      <hr />

      <section>
        <h2>Таблица заявок (&#123; id, status &#125;)</h2>
        <div>
          <button type="button" onClick={() => setRequestRows((prev) => reverseRows(prev))}>
            Переставить строки заявок (reverse)
          </button>
        </div>

        <Table<EnrollmentRequest>
          rows={requestRows}
          getRowKey={(request) => request.id}
          columns={requestColumns}
          emptyMessage="Заявок пока нет."
        />
      </section>
    </main>
  );
}