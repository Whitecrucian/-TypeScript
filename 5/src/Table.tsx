import type { ReactNode } from "react";

export interface TableColumn<T> {
  id: string;
  title: string;
  render: (row: T) => ReactNode;
}

export interface TableProps<T> {
  rows: readonly T[];
  getRowKey: (row: T) => string;
  columns: readonly TableColumn<T>[];
  emptyMessage?: string;
}

export function Table<T>({
  rows,
  getRowKey,
  columns,
  emptyMessage = "Нет записей для отображения.",
}: TableProps<T>) {
  if (rows.length === 0) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.id} scope="col">
              {column.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const rowKey = getRowKey(row);
          return (
            <tr key={rowKey} data-row-key={rowKey}>
              {columns.map((column) => (
                <td key={column.id}>{column.render(row)}</td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}