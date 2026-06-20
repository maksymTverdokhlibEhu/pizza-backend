import { Worker } from "bullmq";
import { ShipmentRepository } from "../../repositories/shipment.repository";
import { ShipmentService } from "../../shipment.service";
import { PIZZA_PRODUCTION_JOBS } from "../types";

const shipmentService = new ShipmentService(new ShipmentRepository());

export const expirationJobWorker = new Worker(
  "pizza-production",
  async (job) => {
    if (job.name === PIZZA_PRODUCTION_JOBS.EXPIRATION_JOB)
      await shipmentService.deleteShipmentsOlderThanAWeek();
  },
  {
    connection: {
      url: process.env.REDIS_URL,
    },
  },
);
