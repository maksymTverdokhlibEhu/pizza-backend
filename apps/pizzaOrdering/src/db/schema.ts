import { pgTable, serial, text, integer, timestamp, boolean } from "drizzle-orm/pg-core";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(),
  amount: integer("amount").notNull(),
  status: text("status").notNull().default("pending"),
  isStaled: boolean("is_staled").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
