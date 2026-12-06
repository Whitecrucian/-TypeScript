import {
  mapCourseDtoToModel,
  parseCourseDto,
  type CourseDto,
  type CourseViewModel,
} from "./courseDto";

const sampleDtos: readonly CourseDto[] = [
  { course_id: "typescript", course_title: "Типизация данных", seats_available: 0 },
  { course_id: "next", course_title: "Серверный rendering", seats_available: 8 },
];

const malformedInputs: readonly unknown[] = [
  { id: "broken", title: null, category: "frontend", seats: "many", version: 1 },
  { id: 12, title: "Неверный id", category: "quality", seats: -1, version: 0 },
];

function areModelsEquivalent(a: CourseViewModel, b: CourseViewModel): boolean {
  return (
    a.id === b.id &&
    a.title === b.title &&
    a.seats === b.seats &&
    a.available === b.available
  );
}

export default function App() {
  const checkedModels = sampleDtos.map((dto) => {
    const firstModel = mapCourseDtoToModel(dto);
    const secondModel = mapCourseDtoToModel(dto);
    const equivalent = areModelsEquivalent(firstModel, secondModel);
    return { dto, model: firstModel, equivalent };
  });

  const invalidChecks = malformedInputs.map((raw) => ({
    raw,
    result: parseCourseDto(raw),
  }));

  return (
    <main>
      <h1>07. DTO в модель интерфейса</h1>

      <section>
        <h2>Проверка seats = 0 и seats = 8</h2>
        <ul>
          {checkedModels.map(({ dto, model, equivalent }) => (
            <li key={model.id}>
              DTO: <code>{JSON.stringify(dto)}</code> → Модель:{" "}
              <strong>{model.title}</strong> (id: {model.id}, seats: {model.seats}, available:{" "}
              {String(model.available)}), повторный вызов эквивалентен: {String(equivalent)}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Отклонённые повреждённые записи</h2>
        <ul>
          {invalidChecks.map(({ raw, result }, index) => (
            <li key={index}>
              <code>{JSON.stringify(raw)}</code> →{" "}
              {result.ok ? "валидно" : `отклонено: ${result.reason}`}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Почему поля DTO не должны идти во все UI-компоненты</h2>
        <p>
          DTO отражает внешний формат обмена (`course_id`, `course_title`, `seats_available`),
          а UI-модель (`id`, `title`, `seats`, `available`) — потребности интерфейса. Если
          протянуть поля DTO по всем компонентам, при изменении имени поля или правила
          доступности на стороне источника придётся править множество представлений вместо одного
          адаптера `mapCourseDtoToModel`.
        </p>
      </section>
    </main>
  );
}