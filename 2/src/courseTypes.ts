export type CourseCategory = "frontend" | "fullstack" | "quality";

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

export type SeatsValidationResult =
  | { ok: true; value: number }
  | { ok: false; error: string };

export function parseSeatsInput(rawValue: string): SeatsValidationResult {
  const trimmed = rawValue.trim();

  if (trimmed === "") {
    return { ok: false, error: "Поле seats не должно быть пустым." };
  }

  if (!/^-?\d+$/.test(trimmed)) {
    return {
      ok: false,
      error: "Поле seats должно быть целым числом от 0 (без дробей и посторонних символов).",
    };
  }

  const parsed = Number(trimmed);

  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    return {
      ok: false,
      error: "Значение seats не может быть меньше 0.",
    };
  }

  return { ok: true, value: parsed };
}