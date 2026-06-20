import { Worker } from "bullmq";
import { OrdersRepository } from "../../orders.repository";
import { OrdersService } from "../../orders.service";

const ordersService = new OrdersService(new OrdersRepository());

export const staleOrderJobWorker = new Worker(
  "pizza-ordering",
  async (job) => {
    const orderId = job.data?.id;

    if (typeof orderId !== "number") {
      return;
    }

    await ordersService.checkIfStaled(orderId);
  },
  {
    connection: {
      url: process.env.REDIS_URL,
    },
  },
);