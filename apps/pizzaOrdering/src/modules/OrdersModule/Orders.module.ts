import type { FastifyInstance } from "fastify";

import { OrdersController } from "./orders.controller";
import { OrdersRepository } from "./orders.repository";
import { OrdersService } from "./orders.service";

export class OrdersModule {
  private ordersController: OrdersController;

  constructor() {
    const ordersRepository = new OrdersRepository();
    const ordersService = new OrdersService(ordersRepository);

    this.ordersController = new OrdersController(ordersService);
  }

  register(app: FastifyInstance) {
    this.ordersController.register(app);
  }
}
