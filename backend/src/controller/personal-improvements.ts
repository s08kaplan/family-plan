import { eq } from "drizzle-orm";
import { db } from "../configs/dbConnection.js";
import { personalImprovements } from "../schema/personal-improvements.js";
import type { ApiResponse } from "../types/api-response.js";
import type { PersonalImprovements } from "../types/types.js";
import type {
  CreatePersonalImprovementRequest,
  UpdatePersonalImprovementRequest,
} from "../validation/personal-improvements.js";

export const createPersonalImprovement = async (
  data: CreatePersonalImprovementRequest
): Promise<ApiResponse<PersonalImprovements>> => {
  const [created] = await db
    .insert(personalImprovements)
    .values({
      userId: data.userId,
      booksRead: data.booksRead ?? [],
      exercisesDone: data.exercisesDone ?? [],
    })
    .returning();
  return { success: true, data: created, message: "Personal improvement created" };
};

export const getAllPersonalImprovements = async (): Promise<ApiResponse<PersonalImprovements[]>> => {
  const rows = await db.select().from(personalImprovements);
  return { success: true, data: rows };
};

export const updatePersonalImprovementById = async (
  id: string,
  data: UpdatePersonalImprovementRequest
): Promise<ApiResponse<PersonalImprovements>> => {
  const [updated] = await db
    .update(personalImprovements)
    .set({
      ...(data.booksRead !== undefined ? { booksRead: data.booksRead } : {}),
      ...(data.exercisesDone !== undefined ? { exercisesDone: data.exercisesDone } : {}),
      updatedAt: new Date(),
    })
    .where(eq(personalImprovements.id, id))
    .returning();

  if (!updated) return { success: false, error: "Record not found" };
  return { success: true, data: updated, message: "Personal improvement updated" };
};

export const deletePersonalImprovementById = async (id: string): Promise<ApiResponse<null>> => {
  await db.delete(personalImprovements).where(eq(personalImprovements.id, id));
  return { success: true, message: "Personal improvement deleted" };
};