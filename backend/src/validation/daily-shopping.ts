import { z } from "zod";
import { createTimestampsSchema } from "./timestamps.js";

export const createDailyShoppingSchema = z.object({
    requiredProducts: z.string(),
    requiredNumberOfProducts: z.number().gte(0),
})

export const updateDailyShoppingSchema = createDailyShoppingSchema.partial()

export const getShoppingByIdSchema = z.object({
        shoppingId: z.uuid()
})

export type CreateShoppingRequest = z.infer<typeof createDailyShoppingSchema>
export type UpdateShoppingRequest = z.infer<typeof updateDailyShoppingSchema>
export type GetShoppingByIdRequest = z.infer<typeof getShoppingByIdSchema>