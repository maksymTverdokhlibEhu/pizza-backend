import "dotenv/config.js";
import { Queue } from "bullmq";

import { AppModule } from "@modules/AppModule";
import { HealthCheckController } from "@modules/HealthCareModule";
import { IngredientsStockController } from "@modules/IngredientsStockModule";
import { ShipmentRepository } from "@modules/ShipmentModule/repositories/shipment.repository";
import { ShipmentService } from "@modules/ShipmentModule/shipment.service";
import "@modules/ShipmentModule/jobs/expirationJob";

export const bullQueue = new Queue("pizza-production", {
	connection: {
		url: process.env.REDIS_URL,
	},
});

const app = new AppModule(3000);
const shipmentService = new ShipmentService(new ShipmentRepository());

(HealthCheckController as any).register(app.fastify);
(IngredientsStockController as any).register(app.fastify);

await bullQueue.waitUntilReady();

await shipmentService.startJobs(bullQueue);

await app.start();
