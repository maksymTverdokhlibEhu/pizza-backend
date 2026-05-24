import { eq } from "drizzle-orm";

import { db } from "../../../db";
import { shipments } from "../../../db/schema";

type NewRow = typeof shipments.$inferInsert;
type Row = typeof shipments.$inferSelect;

export class ShipmentRepository {
	async create(data: NewRow): Promise<Row> {
		const [created] = await db.insert(shipments).values(data).returning();
		return created;
	}

	async getById(id: number): Promise<Row | null> {
		const [row] = await db
			.select()
			.from(shipments)
			.where(eq(shipments.id, id))
			.limit(1);

		return row ?? null;
	}

	async getAll(): Promise<Row[]> {
		return db.select().from(shipments);
	}

	async deleteById(id: number): Promise<Row | null> {
		const [deleted] = await db
			.delete(shipments)
			.where(eq(shipments.id, id))
			.returning();

		return deleted ?? null;
	}

	async createShipment(data: NewRow): Promise<Row> {
		return this.create(data);
	}

	async getShipmentById(id: number): Promise<Row | null> {
		return this.getById(id);
	}

	async getAllShipments(): Promise<Row[]> {
		return this.getAll();
	}

	async deleteShipment(id: number): Promise<Row | null> {
		return this.deleteById(id);
	}
}