import { useState } from "react";
import {
  applyEdit,
  toCoursePreview,
  type Course,
  type CourseEdit,
  type CoursePreview,
} from "./courseEdit";

const initialCourse: Course = {
  id: "react",
  title: "React-интерфейсы",
  category: "frontend",
  seats: 12,
  version: 1,
};

function runCompileTimeChecks(baseCourse: Readonly<Course>): void {
  const validEditSeatsOnly: CourseEdit = { seats: 0 };
  const validEditTitleOnly: CourseEdit = { title: "React 19 — практики" };
  const validEditBoth: CourseEdit = { title: "React-интерфейсы (обновлённый)", seats: 20 };
  const validEmptyEdit: CourseEdit = {};

  void applyEdit(baseCourse, validEditSeatsOnly);
  void applyEdit(baseCourse, validEditTitleOnly);
  void applyEdit(baseCourse, validEditBoth);
  void applyEdit(baseCourse, validEmptyEdit);

  const invalidEditId: CourseEdit = {
    // @ts-expect-error поле id запрещено в CourseEdit
    id: "other-id",
  };

  const invalidEditVersion: CourseEdit = {
    // @ts-expect-error поле version запрещено в CourseEdit
    version: 2,
  };

  // @ts-expect-error свойство id отсутствует в типе CourseEdit
  void applyEdit(baseCourse, { id: "hacked" });
  // @ts-expect-error свойство version отсутствует в типе CourseEdit
  void applyEdit(baseCourse, { version: 99 });

  void invalidEditId;
  void invalidEditVersion;
}

runCompileTimeChecks(initialCourse);

export default function App() {
  const [originalCourse] = useState<Course>(initialCourse);
  const [updatedCourse, setUpdatedCourse] = useState<Course>(() =>
    applyEdit(initialCourse, { seats: 15 })
  );

  const preview: CoursePreview = toCoursePreview(updatedCourse);

  function handleApplySampleEdit(): void {
    const next = applyEdit(originalCourse, {
      title: "React-интерфейсы: продвинутый уровень",
      seats: 0,
    });
    setUpdatedCourse(next);
  }

  return (
    <main>
      <h1>06. Utility types и разрешённое изменение</h1>

      <section>
        <h2>Исходный объект (не изменяется)</h2>
        <p>
          id: {originalCourse.id} | title: {originalCourse.title} | category:{" "}
          {originalCourse.category} | seats: {originalCourse.seats} | version:{" "}
          {originalCourse.version}
        </p>
      </section>

      <section>
        <h2>Результат applyEdit (новый объект)</h2>
        <p>
          id: {updatedCourse.id} | title: {updatedCourse.title} | category:{" "}
          {updatedCourse.category} | seats: {updatedCourse.seats} | version:{" "}
          {updatedCourse.version}
        </p>
        <button type="button" onClick={handleApplySampleEdit}>
          Применить правку (title + seats = 0)
        </button>
      </section>

      <section>
        <h2>CoursePreview (Pick без version)</h2>
        <p>
          id: {preview.id} | title: {preview.title} | category: {preview.category} | seats:{" "}
          {preview.seats}
        </p>
      </section>
    </main>
  );
}