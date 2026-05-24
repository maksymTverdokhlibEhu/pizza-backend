import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

import { pizzaMadeContract, type PizzaMadeBody } from "shared/contracts/pizzaMade.contract";

import { OrdersService } from "./orders.service";

export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  register(app: FastifyInstance) {
    app.post(
      "/orders",
      async (
        req: FastifyRequest<{ Body: PizzaMadeBody }>,
        reply: FastifyReply,
      ) => {
        const result = await this.ordersService.createOrder(req.body);
        return reply.status(result.status).send(result.body);
      },
    );

    app.post(
      pizzaMadeContract.pathResolver(undefined),
      async (
        req: FastifyRequest<{ Body: PizzaMadeBody }>,
        reply: FastifyReply,
      ) => {
        const result = await this.ordersService.markReceivedOrderAsReady(req.body);
        return reply.status(result.status).send(result.body);
      },
    );
  }
}
