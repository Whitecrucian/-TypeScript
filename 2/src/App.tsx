import { useState, type ChangeEvent, type FormEvent } from "react";
import { parseSeatsInput, type Course } from "./courseTypes";

const initialCourses: Course[] = [
  { id: "react", title: "React-интерфейсы", category: "frontend", seats: 12, version: 1 },
  { id: "typescript", title: "Типизация данных", category: "frontend", seats: 0, version: 1 },
  { id: "next", title: "Серверный rendering", category: "fullstack", seats: 8, version: 1 },
  { id: "testing", title: "Проверка поведения UI", category: "quality", seats: 5, version: 1 },
];

export default function App() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [selectedId, setSelectedId] = useState<string>(initialCourses[0].id);

  const activeCourse = courses.find((course) => course.id === selectedId) ?? courses[0];

  const [titleDraft, setTitleDraft] = useState<string>(activeCourse.title);
  const [seatsDraft, setSeatsDraft] = useState<string>(String(activeCourse.seats));
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function selectCourse(course: Course): void {
    setSelectedId(course.id);
    setTitleDraft(course.title);
    setSeatsDraft(String(course.seats));
    setErrorMessage(null);
    setStatusMessage(null);
  }

  function handleTitleChange(event: ChangeEvent<HTMLInputElement>): void {
    setTitleDraft(event.target.value);
    if (errorMessage) {
      setErrorMessage(null);
    }
  }

  function handleSeatsChange(event: ChangeEvent<HTMLInputElement>): void {
    setSeatsDraft(event.target.value);
    if (errorMessage) {
      setErrorMessage(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setStatusMessage(null);

    const nextTitle = titleDraft.trim();
    if (nextTitle === "") {
      setErrorMessage("Название курса (title) не должно быть пустым.");
      return;
    }

    const seatsResult = parseSeatsInput(seatsDraft);
    if (!seatsResult.ok) {
      setErrorMessage(seatsResult.error);
      return;
    }

    setErrorMessage(null);
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.id === activeCourse.id
          ? { ...course, title: nextTitle, seats: seatsResult.value }
          : course
      )
    );
    setStatusMessage(`Изменения для курса «${activeCourse.id}» сохранены.`);
  }

  return (
    <main>
      <h1>Редактирование курса</h1>

      <section>
        <h2>Список курсов</h2>
        <ul>
          {courses.map((course) => (
            <li key={course.id}>
              <strong>{course.title}</strong> ({course.category}) — мест: {course.seats}{" "}
              <button type="button" onClick={() => selectCourse(course)}>
                {course.id === selectedId ? "Редактируется" : "Выбрать"}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Форма изменения курса: {activeCourse.id}</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div>
            <label>
              Название (title):{" "}
              <input type="text" value={titleDraft} onChange={handleTitleChange} />
            </label>
          </div>

          <div>
            <label>
              Количество мест (seats):{" "}
              <input type="text" value={seatsDraft} onChange={handleSeatsChange} />
            </label>
          </div>

          <button type="submit">Сохранить</button>
        </form>

        {errorMessage && <p role="alert">{errorMessage}</p>}
        {statusMessage && <p>{statusMessage}</p>}
      </section>
    </main>
  );
}