import "dotenv/config";

import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";

import { IngridientsModule } from "./modules/IngridientsModule";
import "./modules/OrdersModule/jobs/StaleOrderJob";
import { OrdersModule } from "./modules/OrdersModule";

const app = Fastify({
  logger: true,
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

const typedApp = app.withTypeProvider<ZodTypeProvider>();

const ordersModule = new OrdersModule();
const ingridientsModule = new IngridientsModule();

ordersModule.register(typedApp);
ingridientsModule.register(typedApp);

typedApp.get("/health", async () => ({
  ok: true,
  service: "pizzaOrdering",
}));

app.listen({ port: 3001 })
  .then(() => {
    console.log("Pizza Ordering Service running on http://localhost:3001");
  })
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });