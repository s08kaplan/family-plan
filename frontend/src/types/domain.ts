export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string | null;
  role: string;
}

export interface BookItem {
  id: string;
  name: string;
  author: string | null;
  summary: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookInput {
  name: string;
  author: string;
  summary: string;
}

export type EffectedBodyPart =
  | "wrist"
  | "biceps"
  | "triceps"
  | "upperback"
  | "lowerback"
  | "waist"
  | "calf"
  | "thigh"
  | "quads"
  | "upperchest"
  | "lowerchest"
  | "shoulders"
  | "abs";

export interface DailyExercise {
  id: string;
  name: string;
  sets: number | null;
  requiredTools: string | null;
  effectedBodyParts: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExerciseInput {
  name: string;
  sets: number;
  requiredTools?: string;
  effectedBodyParts: EffectedBodyPart[];
}

export interface DailyShoppingItem {
  id: string;
  requiredProducts: string;
  requiredNumberOfProducts: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateShoppingInput {
  requiredProducts: string;
  requiredNumberOfProducts: number;
}

export interface GameItem {
  id: string;
  name: string;
  target: string | null;
  description: string;
  appropriateAge: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGameInput {
  name: string;
  target: string;
  description: string;
  appropriateAge: number;
}

export interface HealthRecord {
  id: string;
  userId: string;
  lastHospitalVisit: string;
  departments: string | null;
  diagnoses: string[];
  medicines: string[] | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateHealthInput {
  lastHospitalVisit: string;
  departments: string;
  diagnoses: string[];
  medicines: string[];
}

export interface PersonalImprovement {
  id: string;
  userId: string;
  booksRead: string[] | null;
  exercisesDone: string[] | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePersonalImprovementInput {
  userId: string;
  booksRead: string[];
  exercisesDone: string[];
}