export type CourseCategory = "frontend" | "fullstack" | "quality";

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

export interface CourseFormDraft {
  title: string;
  seats: string;
}

export interface CourseFormErrors {
  title?: string;
  seats?: string;
}

export type ParseDraftResult =
  | { ok: true; value: { title: string; seats: number } }
  | { ok: false; errors: CourseFormErrors };

export function createDraftFromCourse(course: Readonly<Course>): CourseFormDraft {
  return {
    title: course.title,
    seats: String(course.seats),
  };
}

export function validateAndParseDraft(draft: Readonly<CourseFormDraft>): ParseDraftResult {
  const errors: CourseFormErrors = {};

  const trimmedTitle = draft.title.trim();
  if (trimmedTitle.length < 1 || trimmedTitle.length > 80) {
    errors.title = "Название должно содержать от 1 до 80 символов после trim.";
  }

  const trimmedSeats = draft.seats.trim();
  if (trimmedSeats === "") {
    errors.seats = "Поле seats не должно быть пустым.";
  } else if (!/^-?\d+$/.test(trimmedSeats)) {
    errors.seats = "Поле seats должно быть целым числом от 0.";
  } else {
    const parsedSeats = Number(trimmedSeats);
    if (!Number.isSafeInteger(parsedSeats) || parsedSeats < 0) {
      errors.seats = "Значение seats должно быть целым числом >= 0.";
    } else if (errors.title === undefined) {
      return {
        ok: true,
        value: {
          title: trimmedTitle,
          seats: parsedSeats,
        },
      };
    }
  }

  return { ok: false, errors };
}

export function buildUpdatedCourse(
  baseCourse: Readonly<Course>,
  parsed: Readonly<{ title: string; seats: number }>
): Course {
  return {
    ...baseCourse,
    title: parsed.title,
    seats: parsed.seats,
  };
}