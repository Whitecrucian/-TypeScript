import { type UseSelectionResult } from "./useSelection";

export interface Course {
  id: string;
  title: string;
  category: "frontend" | "fullstack" | "quality";
  seats: number;
  version: number;
}

interface CatalogListViewProps {
  courses: Course[];
  selection: UseSelectionResult;
}

export function CatalogListView({ courses, selection }: CatalogListViewProps) {
  const { selectedId, select, reset } = selection;

  return (
    <section>
      <h2>Представление 1: Список курсов</h2>
      <button type="button" onClick={reset} disabled={selectedId === null}>
        Сбросить выбор
      </button>
      <ul>
        {courses.map((course) => {
          const isSelected = selectedId === course.id;
          return (
            <li key={course.id}>
              <strong>{course.title}</strong> ({course.category}, мест: {course.seats}, v{course.version}){" "}
              <button type="button" onClick={() => select(course.id)}>
                {isSelected ? "Выбрано" : "Выбрать"}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

interface SelectionSummaryViewProps {
  courses: Course[];
  selection: UseSelectionResult;
}

export function SelectionSummaryView({ courses, selection }: SelectionSummaryViewProps) {
  const { selectedId, reset } = selection;

  if (selectedId === null) {
    return (
      <section>
        <h2>Представление 2: Карточка выбранного курса</h2>
        <p>Выбор сброшен или ещё не сделан (selectedId: null).</p>
      </section>
    );
  }

  const chosenCourse = courses.find((item) => item.id === selectedId);

  return (
    <section>
      <h2>Представление 2: Карточка выбранного курса</h2>
      {chosenCourse ? (
        <div>
          <p>
            Выбран курс: <strong>{chosenCourse.title}</strong> (id: {chosenCourse.id}, мест:{" "}
            {chosenCourse.seats})
          </p>
          <button type="button" onClick={reset}>
            Сбросить выбор
          </button>
        </div>
      ) : (
        <p>Курс с id «{selectedId}» не найден в каталоге.</p>
      )}
    </section>
  );
}