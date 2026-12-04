import { integer, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { timestamps } from "../helpers/timestamps.js";

export const uploads = pgTable("uploads", {
    id: uuid().primaryKey().defaultRandom(),
    filename: text("file_name"),
    path: text("path").notNull(),
    originalName: text("original_name"),
    mimetype: text("mimetype"),
    size: integer("size"),
    type: text("role"),
    ...timestamps
})
