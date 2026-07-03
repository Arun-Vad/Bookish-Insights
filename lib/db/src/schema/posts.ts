import { pgTable, text, serial, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const postsTable = pgTable("posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  author: text("author").notNull(),
  year: integer("year").notNull(),
  image: text("image"),
  dek: text("dek").notNull(),
  caricatureCaption: text("caricature_caption").notNull(),
  takeaways: jsonb("takeaways").$type<string[]>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertPostSchema = createInsertSchema(postsTable, {
  takeaways: z.array(z.string().min(1)).min(1),
}).omit({ id: true, createdAt: true, slug: true });

export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = typeof postsTable.$inferSelect;
