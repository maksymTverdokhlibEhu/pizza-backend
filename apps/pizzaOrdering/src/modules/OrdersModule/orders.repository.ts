import { and, eq } from "drizzle-orm";

import { db } from "../../db/client";
import { orders } from "../../db/schema";
import type { PizzaMadeBody } from "shared/contracts/pizzaMade.contract";

type OrderRow = typeof orders.$inferSelect;
type NewOrderRow = typeof orders.$inferInsert;

export class OrdersRepository {
  async create(data: NewOrderRow): Promise<OrderRow> {
    const [row] = await db.insert(orders).values(data).returning();

    return row;
  }

  async findById(orderId: number): Promise<OrderRow | null> {
    const [row] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, orderId))
      .limit(1);

    return row ?? null;
  }

  async findPendingOrderByPizza(body: PizzaMadeBody): Promise<OrderRow | null> {
    const [row] = await db
      .select()
      .from(orders)
      .where(
        and(
          eq(orders.type, body.type),
          eq(orders.amount, body.amount),
          eq(orders.status, "pending"),
        ),
      )
      .limit(1);

    return row ?? null;
  }

  async markReady(orderId: number): Promise<OrderRow | null> {
    const [row] = await db
      .update(orders)
      .set({ status: "ready" })
      .where(eq(orders.id, orderId))
      .returning();

    return row ?? null;
  }

  async markStaled(orderId: number): Promise<OrderRow | null> {
    const [row] = await db
      .update(orders)
      .set({ isStaled: true })
      .where(eq(orders.id, orderId))
      .returning();

    return row ?? null;
  }
}
