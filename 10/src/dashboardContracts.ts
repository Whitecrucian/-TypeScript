export type CourseCategory = "frontend" | "fullstack" | "quality";

export interface CourseDto {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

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

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; path: string; message: string };

export type DraftParseResult =
  | { ok: true; value: { title: string; seats: number } }
  | { ok: false; errors: CourseFormErrors };

const VALID_CATEGORIES: readonly CourseCategory[] = [
  "frontend",
  "fullstack",
  "quality",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCategory(value: unknown): value is CourseCategory {
  return (
    typeof value === "string" &&
    VALID_CATEGORIES.some((category) => category === value)
  );
}

export function validateCourses(raw: unknown): ValidationResult<Course[]> {
  if (!Array.isArray(raw)) {
    return {
      ok: false,
      path: "$",
      message: "Ожидался массив записей курсов.",
    };
  }

  const result: Course[] = [];

  for (let i = 0; i < raw.length; i += 1) {
    const entry: unknown = raw[i];
    const basePath = `[${i}]`;

    if (!isRecord(entry)) {
      return {
        ok: false,
        path: basePath,
        message: "Элемент списка должен быть объектом.",
      };
    }

    const id: unknown = entry["id"];
    if (typeof id !== "string" || id.trim() === "") {
      return {
        ok: false,
        path: `${basePath}.id`,
        message: "Поле id должно быть непустой строкой.",
      };
    }

    const title: unknown = entry["title"];
    if (typeof title !== "string" || title.trim() === "") {
      return {
        ok: false,
        path: `${basePath}.title`,
        message: "Поле title должно быть непустой строкой.",
      };
    }

    const category: unknown = entry["category"];
    if (!isCategory(category)) {
      return {
        ok: false,
        path: `${basePath}.category`,
        message:
          "Поле category должно быть равно frontend, fullstack или quality.",
      };
    }

    const seats: unknown = entry["seats"];
    if (typeof seats !== "number" || !Number.isInteger(seats) || seats < 0) {
      return {
        ok: false,
        path: `${basePath}.seats`,
        message: "Поле seats должно быть целым числом от 0.",
      };
    }

    const version: unknown = entry["version"];
    if (
      typeof version !== "number" ||
      !Number.isInteger(version) ||
      version < 1
    ) {
      return {
        ok: false,
        path: `${basePath}.version`,
        message: "Поле version должно быть целым числом от 1.",
      };
    }

    const dto: CourseDto = {
      id,
      title,
      category,
      seats,
      version,
    };

    const model: Course = {
      id: dto.id,
      title: dto.title,
      category: dto.category,
      seats: dto.seats,
      version: dto.version,
    };

    result.push(model);
  }

  return { ok: true, data: result };
}

export function createDraft(course: Readonly<Course>): CourseFormDraft {
  return {
    title: course.title,
    seats: String(course.seats),
  };
}

export function validateDraft(draft: Readonly<CourseFormDraft>): DraftParseResult {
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
      errors.seats = "Значение seats должно быть целым числом от 0.";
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

export function applyCourseEdit(
  original: Readonly<Course>,
  nextValues: Readonly<{ title: string; seats: number }>
): Course {
  return {
    ...original,
    title: nextValues.title,
    seats: nextValues.seats,
  };
}