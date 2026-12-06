export type CourseCategory = "frontend" | "fullstack" | "quality";

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; path: string; message: string };

const ALLOWED_CATEGORIES: readonly CourseCategory[] = [
  "frontend",
  "fullstack",
  "quality",
];

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCourseCategory(value: unknown): value is CourseCategory {
  return (
    typeof value === "string" &&
    ALLOWED_CATEGORIES.some((allowed) => allowed === value)
  );
}

export function validateCourses(raw: unknown): ValidationResult<Course[]> {
  if (!Array.isArray(raw)) {
    return {
      ok: false,
      path: "$",
      message: "Ожидался массив курсов.",
    };
  }

  const verifiedCourses: Course[] = [];

  for (let index = 0; index < raw.length; index += 1) {
    const item: unknown = raw[index];
    const itemPath = `[${index}]`;

    if (!isPlainObject(item)) {
      return {
        ok: false,
        path: itemPath,
        message: "Элемент списка курсов должен быть объектом.",
      };
    }

    const idVal: unknown = item["id"];
    if (typeof idVal !== "string" || idVal.trim() === "") {
      return {
        ok: false,
        path: `${itemPath}.id`,
        message: "Поле id должно быть непустой строкой.",
      };
    }

    const titleVal: unknown = item["title"];
    if (typeof titleVal !== "string" || titleVal.trim() === "") {
      return {
        ok: false,
        path: `${itemPath}.title`,
        message: "Поле title должно быть непустой строкой.",
      };
    }

    const categoryVal: unknown = item["category"];
    if (!isCourseCategory(categoryVal)) {
      return {
        ok: false,
        path: `${itemPath}.category`,
        message:
          "Поле category должно иметь одно из значений: frontend, fullstack, quality.",
      };
    }

    const seatsVal: unknown = item["seats"];
    if (
      typeof seatsVal !== "number" ||
      !Number.isInteger(seatsVal) ||
      seatsVal < 0
    ) {
      return {
        ok: false,
        path: `${itemPath}.seats`,
        message: "Поле seats должно быть целым числом >= 0.",
      };
    }

    const versionVal: unknown = item["version"];
    if (
      typeof versionVal !== "number" ||
      !Number.isInteger(versionVal) ||
      versionVal < 1
    ) {
      return {
        ok: false,
        path: `${itemPath}.version`,
        message: "Поле version должно быть целым числом >= 1.",
      };
    }

    verifiedCourses.push({
      id: idVal,
      title: titleVal,
      category: categoryVal,
      seats: seatsVal,
      version: versionVal,
    });
  }

  return { ok: true, data: verifiedCourses };
}