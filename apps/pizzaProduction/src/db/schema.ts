import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

export const ingredients = pgTable("ingredients", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
});

export const shipments = pgTable("shipments", {
  id: serial("id").primaryKey(),
  warehouse: text("warehouse").notNull(),
  ingredientId: text("ingredient_id").notNull(),
  units: integer("units").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
