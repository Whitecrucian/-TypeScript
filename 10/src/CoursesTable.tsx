import type { ReactNode } from "react";
import type { Course } from "./dashboardContracts";

export interface TableColumn<T> {
  id: string;
  title: string;
  render: (row: T) => ReactNode;
}

export interface CoursesTableProps {
  rows: readonly Course[];
  selectedId: string | null;
  onSelectRow: (id: string) => void;
}

export function CoursesTable({
  rows,
  selectedId,
  onSelectRow,
}: CoursesTableProps) {
  if (rows.length === 0) {
    return <p>Пустой набор данных: записей для отображения нет.</p>;
  }

  const columns: readonly TableColumn<Course>[] = [
    { id: "id", title: "ID", render: (row) => row.id },
    { id: "title", title: "Название", render: (row) => row.title },
    { id: "category", title: "Категория", render: (row) => row.category },
    { id: "seats", title: "Места", render: (row) => row.seats },
    { id: "version", title: "Версия", render: (row) => `v${row.version}` },
    {
      id: "action",
      title: "Действие",
      render: (row) => (
        <button type="button" onClick={() => onSelectRow(row.id)}>
          {selectedId === row.id ? "Выбран" : "Редактировать"}
        </button>
      ),
    },
  ];

  return (
    <table>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.id} scope="col">
              {col.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            {columns.map((col) => (
              <td key={col.id}>{col.render(row)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}