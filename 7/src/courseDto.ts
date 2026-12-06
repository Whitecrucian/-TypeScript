export interface CourseDto {
  course_id: string;
  course_title: string;
  seats_available: number;
}

export interface CourseViewModel {
  id: string;
  title: string;
  seats: number;
  available: boolean;
}

export type ParseDtoResult =
  | { ok: true; dto: CourseDto }
  | { ok: false; reason: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseCourseDto(raw: unknown): ParseDtoResult {
  if (!isRecord(raw)) {
    return { ok: false, reason: "Запись не является объектом." };
  }

  const courseId = raw["course_id"];
  const courseTitle = raw["course_title"];
  const seatsAvailable = raw["seats_available"];

  if (typeof courseId !== "string" || courseId.trim() === "") {
    return { ok: false, reason: "Поле course_id должно быть непустой строкой." };
  }

  if (typeof courseTitle !== "string" || courseTitle.trim() === "") {
    return { ok: false, reason: "Поле course_title должно быть непустой строкой." };
  }

  if (
    typeof seatsAvailable !== "number" ||
    !Number.isInteger(seatsAvailable) ||
    seatsAvailable < 0
  ) {
    return {
      ok: false,
      reason: "Поле seats_available должно быть целым числом >= 0.",
    };
  }

  const dto: CourseDto = {
    course_id: courseId,
    course_title: courseTitle,
    seats_available: seatsAvailable,
  };

  return { ok: true, dto };
}

export function mapCourseDtoToModel(dto: Readonly<CourseDto>): CourseViewModel {
  return {
    id: dto.course_id,
    title: dto.course_title,
    seats: dto.seats_available,
    available: dto.seats_available > 0,
  };
}