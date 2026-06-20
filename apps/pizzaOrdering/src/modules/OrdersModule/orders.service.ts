import {
  pizzaMadeBodySchema,
  type PizzaMadeBody,
} from "shared/contracts/pizzaMade.contract";

import { bullQueue } from "./bullQueue";
import { OrdersRepository } from "./orders.repository";

type RouteResult =
  | { status: 201; body: unknown }
  | { status: 400; body: unknown }
  | { status: 404; body: { message: string } };

export class OrdersService {
  constructor(private ordersRepository: OrdersRepository) {}

  async checkIfStaled(orderId: number) {
    const order = await this.ordersRepository.findById(orderId);

    if (!order) {
      return null;
    }

    if (order.status === "finished") {
      return order;
    }

    const staleAfterMs = (2 * 60 + 1) * 60 * 1000;
    const createdAtMs = new Date(order.createdAt).getTime();
    const isOldEnough = Date.now() - createdAtMs >= staleAfterMs;

    if (!isOldEnough) {
      return order;
    }

    return this.ordersRepository.markStaled(orderId);
  }

  async createOrder(rawBody: unknown): Promise<RouteResult> {
    const parsed = pizzaMadeBodySchema.safeParse(rawBody);

    if (!parsed.success) {
      return {
        status: 400,
        body: parsed.error,
      };
    }

    const body = parsed.data;
    const order = await this.ordersRepository.create({
      type: body.type,
      amount: body.amount,
      status: "pending",
    });

    await bullQueue.add(
      "StaleOrderJob",
      {
        id: order.id,
      },
      {
        delay: 2 * 60 * 60 * 1000,
      },
    );

    return {
      status: 201,
      body: order,
    };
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
