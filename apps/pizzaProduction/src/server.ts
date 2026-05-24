import "dotenv/config.js";

import { AppModule } from "@modules/AppModule";
import { HealthCheckController } from "@modules/HealthCareModule";
import { IngredientsStockController } from "@modules/IngredientsStockModule";

const app = new AppModule(3000);

(HealthCheckController as any).register(app.fastify);
(IngredientsStockController as any).register(app.fastify);

app.start();
