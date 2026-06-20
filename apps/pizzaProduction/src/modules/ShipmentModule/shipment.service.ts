import { Queue } from "bullmq";
import { RegisterShipmentDto } from "./dto/shipment.dto";
import { ShipmentRepository } from "./repositories/shipment.repository";
import { WarehouseConfig } from "./types/types";

export class ShipmentService {
  constructor(private shipmentRepository: ShipmentRepository) {}

  async deleteShipmentsOlderThanAWeek() {
    const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const shipments = await this.shipmentRepository.getAll();

    const oldShipments = shipments.filter(
      (shipment) => new Date(shipment.createdAt).getTime() < oneWeekAgo,
    );

    const deletedShipments = [];

    for (const shipment of oldShipments) {
      const deleted = await this.shipmentRepository.deleteById(shipment.id);

      if (deleted) {
        deletedShipments.push(deleted);
      }
    }

    return deletedShipments;
  }

  private warehouses: Record<string, WarehouseConfig> = {
    A: {
      workingHours: { from: 8, to: 18 },
      minUnits: 100,
      maxUnits: 5000,
    },
    B: {
      workingHours: { from: 6, to: 22 },
      minUnits: 50,
      maxUnits: 2000,
    },
  };

  async startJobs(queue: Queue) {
    await queue.add(
      "expiration-job",
      {},
      {
        repeat: {
          pattern: "0 0 * * *",
        },
      },
    );
  }

  async registerShipment(dto: RegisterShipmentDto) {
    const { targetWarehouse, ingredients } = dto;

    const config = this.warehouses[targetWarehouse];

    if (!config) {
      throw new Error("Unknown warehouse");
    }

    const strategy = this.createStrategy(config);

    strategy.validateWorkingHours();

    const createdShipments = [];

    for (const ingredient of ingredients) {
      const { id, units } = ingredient;

      strategy.validateMinUnits(units);

      const parts = strategy.splitIfNeeded(units);

      for (const part of parts) {
        const created = await this.shipmentRepository.create({
          warehouse: targetWarehouse,
          ingredientId: id,
          units: part,
        });

        createdShipments.push(created);
      }
    }

    return createdShipments;
  }

  private createStrategy(config: WarehouseConfig) {
    return {
      validateWorkingHours: () => {
        const currentHour = new Date().getHours();

        if (
          currentHour < config.workingHours.from ||
          currentHour >= config.workingHours.to
        ) {
          throw new Error("Shipment rejected: out of working hours");
        }
      },

      validateMinUnits: (units: number) => {
        if (units < config.minUnits) {
          throw new Error("Shipment rejected: below minimum units");
        }
      },

      splitIfNeeded: (units: number): number[] => {
        if (units <= config.maxUnits) {
          return [units];
        }

        const result: number[] = [];
        let remaining = units;

        while (remaining > 0) {
          const chunk = Math.min(1000, remaining);
          result.push(chunk);
          remaining -= chunk;
        }

        return result;
      },
    };
  }
}