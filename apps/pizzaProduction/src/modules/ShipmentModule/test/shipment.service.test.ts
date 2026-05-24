import { afterEach, describe, expect, it, vi } from "vitest";

import { ShipmentService } from "../shipment.service";

describe("ShipmentService", () => {
	const createRepositoryMock = () => ({
		create: vi.fn(),
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("throws when warehouse is unknown", async () => {
		const shipmentRepository = createRepositoryMock();
		const service = new ShipmentService(shipmentRepository as any);

		await expect(
			service.registerShipment({
				targetWarehouse: "Z",
				ingredients: [{ id: "cheese", units: 100 }],
			}),
		).rejects.toThrow("Unknown warehouse");

		expect(shipmentRepository.create).not.toHaveBeenCalled();
	});

	it("throws when shipment is outside working hours", async () => {
		vi.spyOn(Date.prototype, "getHours").mockReturnValue(7);

		const shipmentRepository = createRepositoryMock();
		const service = new ShipmentService(shipmentRepository as any);

		await expect(
			service.registerShipment({
				targetWarehouse: "A",
				ingredients: [{ id: "cheese", units: 100 }],
			}),
		).rejects.toThrow("Shipment rejected: out of working hours");

		expect(shipmentRepository.create).not.toHaveBeenCalled();
	});

	it("throws when units are below the minimum", async () => {
		vi.spyOn(Date.prototype, "getHours").mockReturnValue(10);

		const shipmentRepository = createRepositoryMock();
		const service = new ShipmentService(shipmentRepository as any);

		await expect(
			service.registerShipment({
				targetWarehouse: "A",
				ingredients: [{ id: "cheese", units: 99 }],
			}),
		).rejects.toThrow("Shipment rejected: below minimum units");

		expect(shipmentRepository.create).not.toHaveBeenCalled();
	});

	it("creates one shipment when the amount fits into a single part", async () => {
		vi.spyOn(Date.prototype, "getHours").mockReturnValue(10);

		const shipmentRepository = createRepositoryMock();
		shipmentRepository.create.mockResolvedValue({
			id: 1,
			warehouse: "A",
			ingredientId: "cheese",
			units: 100,
		});

		const service = new ShipmentService(shipmentRepository as any);

		const result = await service.registerShipment({
			targetWarehouse: "A",
			ingredients: [{ id: "cheese", units: 100 }],
		});

		expect(shipmentRepository.create).toHaveBeenCalledTimes(1);
		expect(shipmentRepository.create).toHaveBeenCalledWith({
			warehouse: "A",
			ingredientId: "cheese",
			units: 100,
		});
		expect(result).toEqual([
			{
				id: 1,
				warehouse: "A",
				ingredientId: "cheese",
				units: 100,
			},
		]);
	});

	it("splits large shipments into chunks of up to 1000 units", async () => {
		vi.spyOn(Date.prototype, "getHours").mockReturnValue(10);

		const shipmentRepository = createRepositoryMock();
		shipmentRepository.create
			.mockResolvedValueOnce({
				id: 1,
				warehouse: "B",
				ingredientId: "tomato",
				units: 1000,
			})
			.mockResolvedValueOnce({
				id: 2,
				warehouse: "B",
				ingredientId: "tomato",
				units: 1000,
			})
			.mockResolvedValueOnce({
				id: 3,
				warehouse: "B",
				ingredientId: "tomato",
				units: 500,
			});

		const service = new ShipmentService(shipmentRepository as any);

		const result = await service.registerShipment({
			targetWarehouse: "B",
			ingredients: [{ id: "tomato", units: 2500 }],
		});

		expect(shipmentRepository.create).toHaveBeenCalledTimes(3);
		expect(shipmentRepository.create).toHaveBeenNthCalledWith(1, {
			warehouse: "B",
			ingredientId: "tomato",
			units: 1000,
		});
		expect(shipmentRepository.create).toHaveBeenNthCalledWith(2, {
			warehouse: "B",
			ingredientId: "tomato",
			units: 1000,
		});
		expect(shipmentRepository.create).toHaveBeenNthCalledWith(3, {
			warehouse: "B",
			ingredientId: "tomato",
			units: 500,
		});
		expect(result).toHaveLength(3);
	});
});
