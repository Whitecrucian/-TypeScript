import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  applyCourseEdit,
  createDraft,
  validateDraft,
  type Course,
  type CourseFormDraft,
  type CourseFormErrors,
} from "./dashboardContracts";

export interface CourseEditorProps {
  course: Course;
  onSave: (updated: Course) => void;
}

export function CourseEditor({ course, onSave }: CourseEditorProps) {
  const [draft, setDraft] = useState<CourseFormDraft>(() => createDraft(course));
  const [errors, setErrors] = useState<CourseFormErrors>({});
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setDraft(createDraft(course));
    setErrors({});
    setNotice(null);
  }, [course]);

  function handleTitleChange(event: ChangeEvent<HTMLInputElement>): void {
    const value = event.target.value;
    setDraft((prev) => ({ ...prev, title: value }));
    setErrors((prev) => ({ ...prev, title: undefined }));
    setNotice(null);
  }

  function handleSeatsChange(event: ChangeEvent<HTMLInputElement>): void {
    const value = event.target.value;
    setDraft((prev) => ({ ...prev, seats: value }));
    setErrors((prev) => ({ ...prev, seats: undefined }));
    setNotice(null);
  }

  function handleCancel(): void {
    setDraft(createDraft(course));
    setErrors({});
    setNotice("Изменения отменены, восстановлены исходные значения.");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const parsed = validateDraft(draft);
    if (!parsed.ok) {
      setErrors(parsed.errors);
      setNotice(null);
      return;
    }

    const updated = applyCourseEdit(course, parsed.value);
    setErrors({});
    setNotice("Изменения сохранены в локальном состоянии.");
    onSave(updated);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label>
          Название (1–80 символов после trim):{" "}
          <input type="text" value={draft.title} onChange={handleTitleChange} />
        </label>
        {errors.title && <p role="alert">{errors.title}</p>}
      </div>

      <div>
        <label>
          Свободные места (целое &ge; 0):{" "}
          <input type="text" value={draft.seats} onChange={handleSeatsChange} />
        </label>
        {errors.seats && <p role="alert">{errors.seats}</p>}
      </div>

      <div>
        <button type="submit">Сохранить</button>{" "}
        <button type="button" onClick={handleCancel}>
          Отмена
        </button>
      </div>

      {notice && <p>{notice}</p>}
    </form>
  );
}