import { CatalogListView, SelectionSummaryView, type Course } from "./SelectionViews";
import { useSelection } from "./useSelection";

const courses: Course[] = [
  { id: "react", title: "React-интерфейсы", category: "frontend", seats: 12, version: 1 },
  { id: "typescript", title: "Типизация данных", category: "frontend", seats: 0, version: 1 },
  { id: "next", title: "Серверный rendering", category: "fullstack", seats: 8, version: 1 },
  { id: "testing", title: "Проверка поведения UI", category: "quality", seats: 5, version: 1 },
];

export default function App() {
  const sharedSelection = useSelection(null);
  const independentSelection = useSelection("react");

  function runNegativeExample(): void {
    // @ts-expect-error select принимает только string, а не number
    sharedSelection.select(42);
  }

  return (
    <main>
      <h1>Управление выбором через useSelection</h1>

      <section>
        <h2>Общее состояние между двумя представлениями</h2>
        <CatalogListView courses={courses} selection={sharedSelection} />
        <SelectionSummaryView courses={courses} selection={sharedSelection} />
      </section>

      <hr />

      <section>
        <h2>Второй независимый экземпляр хука на верхнем уровне</h2>
        <p>Начальный выбор: {independentSelection.selectedId ?? "null"}</p>
        <button type="button" onClick={independentSelection.reset}>
          Сбросить второй экземпляр
        </button>
        <button type="button" onClick={runNegativeExample} hidden>
          Проверка типа
        </button>
      </section>
    </main>
  );
}