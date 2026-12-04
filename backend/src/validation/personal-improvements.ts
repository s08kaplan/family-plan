import { z } from "zod";
import { createTimestampsSchema } from "./timestamps.js";

export const createPersonalImprovementSchema = z
  .object({
    userId: z.uuid(),
    booksRead: z.array(z.string()).default([]),
    exercisesDone: z.array(z.string()).default([]),
  })
  

export const updatePersonalImprovementSchema = createPersonalImprovementSchema.partial();

export const getPersonalImprovementByIdSchema = z.object({
  personalImprovementId: z.uuid(),
});

export type CreatePersonalImprovementRequest = z.infer<typeof createPersonalImprovementSchema>;
export type UpdatePersonalImprovementRequest = z.infer<typeof updatePersonalImprovementSchema>;
export type GetPersonalImprovementByIdRequest = z.infer<typeof getPersonalImprovementByIdSchema>;
