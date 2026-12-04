import { z } from "zod"
import { createTimestampsSchema } from "./timestamps.js";

export const createBooksForParentsSchema = z.object({
    name: z.string(),
    author: z.string(),
    summary: z.string(),
})

export const updateBooksForParentsSchema = createBooksForParentsSchema.partial()

export const getBookByIdSchema = z.object({
        bookId: z.uuid()
})

export type CreateBookRequest = z.infer<typeof createBooksForParentsSchema>
export type UpdateBookRequest = z.infer<typeof updateBooksForParentsSchema>
export type GetBookByIdRequest = z.infer<typeof getBookByIdSchema>