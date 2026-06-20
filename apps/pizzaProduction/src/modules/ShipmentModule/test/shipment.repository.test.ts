import { beforeEach, describe, expect, it, vi } from "vitest";

const dbMock = vi.hoisted(() => ({
	insert: vi.fn(),
	select: vi.fn(),
	delete: vi.fn(),
}));

vi.mock("../../../db", () => ({
	db: dbMock,
}));

import { ShipmentRepository } from "../repositories/shipment.repository";

describe("ShipmentRepository", () => {
	const repository = new ShipmentRepository();

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("creates a shipment", async () => {
		const createdRow = {
			id: 1,
			warehouse: "A",
			ingredientId: "cheese",
			units: 100,
			createdAt: new Date(),
		};

		const returning = vi.fn().mockResolvedValue([createdRow]);
		const values = vi.fn().mockReturnValue({ returning });
		const insert = vi.fn().mockReturnValue({ values });
		dbMock.insert.mockReturnValue({ values });

		const result = await repository.create({
			warehouse: "A",
			ingredientId: "cheese",
			units: 100,
		} as any);

		expect(dbMock.insert).toHaveBeenCalledTimes(1);
		expect(values).toHaveBeenCalledWith({
			warehouse: "A",
			ingredientId: "cheese",
			units: 100,
		});
		expect(result).toEqual(createdRow);
	});

	it("returns shipment by id", async () => {
		const row = {
			id: 2,
			warehouse: "B",
			ingredientId: "tomato",
			units: 250,
			createdAt: new Date(),
		};

		const limit = vi.fn().mockResolvedValue([row]);
		const where = vi.fn().mockReturnValue({ limit });
		const from = vi.fn().mockReturnValue({ where });
		const select = vi.fn().mockReturnValue({ from });
		dbMock.select.mockReturnValue({ from });

		const result = await repository.getById(2);

		expect(dbMock.select).toHaveBeenCalledTimes(1);
		expect(where).toHaveBeenCalledTimes(1);
		expect(result).toEqual(row);
	});

	it("returns null when shipment is not found", async () => {
		const limit = vi.fn().mockResolvedValue([]);
		const where = vi.fn().mockReturnValue({ limit });
		dbMock.select.mockReturnValue({ from: vi.fn().mockReturnValue({ where }) });

		const result = await repository.getById(999);

		expect(result).toBeNull();
	});

	it("returns all shipments", async () => {
		const rows = [
			{
				id: 1,
				warehouse: "A",
				ingredientId: "cheese",
				units: 100,
				createdAt: new Date(),
			},
		];

		dbMock.select.mockReturnValue({ from: vi.fn().mockResolvedValue(rows) });

		const result = await repository.getAll();

		expect(result).toEqual(rows);
	});

	it("deletes shipment by id", async () => {
		const deletedRow = {
			id: 3,
			warehouse: "A",
			ingredientId: "olive",
			units: 150,
			createdAt: new Date(),
		};

		const returning = vi.fn().mockResolvedValue([deletedRow]);
		const where = vi.fn().mockReturnValue({ returning });
		const deleteQuery = vi.fn().mockReturnValue({ where });
		dbMock.delete.mockReturnValue({ where });

		const result = await repository.deleteById(3);

		expect(dbMock.delete).toHaveBeenCalledTimes(1);
		expect(where).toHaveBeenCalledTimes(1);
		expect(result).toEqual(deletedRow);
	});

	it("calls alias methods", async () => {
		const createSpy = vi.spyOn(repository, "create").mockResolvedValue({} as any);
		const getByIdSpy = vi.spyOn(repository, "getById").mockResolvedValue(null);
		const getAllSpy = vi.spyOn(repository, "getAll").mockResolvedValue([]);
		const deleteByIdSpy = vi.spyOn(repository, "deleteById").mockResolvedValue(null);

		await repository.createShipment({} as any);
		await repository.getShipmentById(1);
		await repository.getAllShipments();
		await repository.deleteShipment(1);

		expect(createSpy).toHaveBeenCalledTimes(1);
		expect(getByIdSpy).toHaveBeenCalledWith(1);
		expect(getAllSpy).toHaveBeenCalledTimes(1);
		expect(deleteByIdSpy).toHaveBeenCalledWith(1);
	});
});
