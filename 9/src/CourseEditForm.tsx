import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  buildUpdatedCourse,
  createDraftFromCourse,
  validateAndParseDraft,
  type Course,
  type CourseFormDraft,
  type CourseFormErrors,
} from "./courseForm";

export interface CourseEditFormProps {
  course: Course;
  onSave: (updated: Course) => void;
}

export function CourseEditForm({ course, onSave }: CourseEditFormProps) {
  const [draft, setDraft] = useState<CourseFormDraft>(() => createDraftFromCourse(course));
  const [fieldErrors, setFieldErrors] = useState<CourseFormErrors>({});
  const [statusNote, setStatusNote] = useState<string | null>(null);

  useEffect(() => {
    setDraft(createDraftFromCourse(course));
    setFieldErrors({});
    setStatusNote(null);
  }, [course]);

  function handleTitleChange(event: ChangeEvent<HTMLInputElement>): void {
    const nextTitle = event.target.value;
    setDraft((prev) => ({ ...prev, title: nextTitle }));
    setFieldErrors((prev) => ({ ...prev, title: undefined }));
    setStatusNote(null);
  }

  function handleSeatsChange(event: ChangeEvent<HTMLInputElement>): void {
    const nextSeats = event.target.value;
    setDraft((prev) => ({ ...prev, seats: nextSeats }));
    setFieldErrors((prev) => ({ ...prev, seats: undefined }));
    setStatusNote(null);
  }

  function handleCancel(): void {
    setDraft(createDraftFromCourse(course));
    setFieldErrors({});
    setStatusNote("Изменения отменены, восстановлены значения записи.");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const result = validateAndParseDraft(draft);
    if (!result.ok) {
      setFieldErrors(result.errors);
      setStatusNote(null);
      return;
    }

    const updatedCourse = buildUpdatedCourse(course, result.value);
    setFieldErrors({});
    setStatusNote("Сохранено локально.");
    onSave(updatedCourse);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label>
          Title (1–80 символов после trim):{" "}
          <input type="text" value={draft.title} onChange={handleTitleChange} />
        </label>
        {fieldErrors.title && <p role="alert">{fieldErrors.title}</p>}
      </div>

      <div>
        <label>
          Seats (целое число &ge; 0):{" "}
          <input type="text" value={draft.seats} onChange={handleSeatsChange} />
        </label>
        {fieldErrors.seats && <p role="alert">{fieldErrors.seats}</p>}
      </div>

      <div>
        <button type="submit">Сохранить</button>{" "}
        <button type="button" onClick={handleCancel}>
          Отмена
        </button>
      </div>

      {statusNote && <p>{statusNote}</p>}
    </form>
  );
}