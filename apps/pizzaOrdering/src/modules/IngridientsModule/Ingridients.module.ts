import type { FastifyInstance } from "fastify";

import { IngridientsController } from "./ingridients.controller";
import { IngridientsService } from "./ingridients.service";

export class IngridientsModule {
  private ingridientsController: IngridientsController;

  constructor() {
    const ingridientsService = new IngridientsService();

    this.ingridientsController = new IngridientsController(ingridientsService);
  }

  register(app: FastifyInstance) {
    this.ingridientsController.register(app);
  }
}