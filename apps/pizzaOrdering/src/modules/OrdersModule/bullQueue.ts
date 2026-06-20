import { Queue } from "bullmq";

export const bullQueue = new Queue("pizza-ordering", {
  connection: {
    url: process.env.REDIS_URL,
  },
});