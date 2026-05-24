import {
  pizzaMadeBodySchema,
  type PizzaMadeBody,
} from "shared/contracts/pizzaMade.contract";

import { OrdersRepository } from "./orders.repository";

type RouteResult =
  | { status: 201; body: unknown }
  | { status: 400; body: unknown }
  | { status: 404; body: { message: string } };

export class OrdersService {
  constructor(private ordersRepository: OrdersRepository) {}

  async createOrder(rawBody: unknown): Promise<RouteResult> {
    const parsed = pizzaMadeBodySchema.safeParse(rawBody);

    if (!parsed.success) {
      return {
        status: 400,
        body: parsed.error,
      };
    }

    const body = parsed.data;

    return this.ordersRepository.create({
      type: body.type,
      amount: body.amount,
      status: "pending",
    }).then((order) => ({
      status: 201,
      body: order,
    }));
  }

  async markReceivedOrderAsReady(rawBody: unknown): Promise<RouteResult> {
    const parsed = pizzaMadeBodySchema.safeParse(rawBody);

    if (!parsed.success) {
      return {
        status: 400,
        body: parsed.error,
      };
    }

    const body: PizzaMadeBody = parsed.data;

    const order = await this.ordersRepository.findPendingOrderByPizza(body);

    if (!order) {
      return {
        status: 404,
        body: { message: "Order not found" },
      };
    }

    const updated = await this.ordersRepository.markReady(order.id);

    if (!updated) {
      return {
        status: 404,
        body: { message: "Order was not updated" },
      };
    }

    return {
      status: 201,
      body: updated,
    };
  }
}
