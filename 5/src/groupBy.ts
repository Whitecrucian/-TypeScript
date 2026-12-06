export type CourseCategory = "frontend" | "fullstack" | "quality";

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  seats: number;
  version: number;
}

export type RequestStatus = "new" | "approved" | "rejected";

export interface EnrollmentRequest {
  id: string;
  status: RequestStatus;
}

export function groupBy<T>(
  items: readonly T[],
  getKey: (item: T) => string
): Record<string, T[]> {
  const groups: Record<string, T[]> = {};

  for (const item of items) {
    const key = getKey(item);
    const existingGroup = groups[key];
    if (existingGroup) {
      groups[key] = [...existingGroup, item];
    } else {
      groups[key] = [item];
    }
  }

  return groups;
}