import { buildRestContract } from "@lokalise/api-contracts";
import {
  buildFastifyRoute,
  buildFastifyRouteHandler,
} from "@lokalise/fastify-api-contracts";
import { z } from "zod";

export const pizzaMadeBodySchema = z.object({
  type: z.string().min(1),
  amount: z.number().int().positive(),
});

export const pizzaMadeResponseSchema = z.object({
  ok: z.literal(true),
});

export const pizzaMadeContract = buildRestContract({
  method: "post",
  pathResolver: () => "/pizzas/made",
  requestBodySchema: pizzaMadeBodySchema,
  successResponseBodySchema: pizzaMadeResponseSchema,
});

export const buildPizzaMadeRoute = (handler: any) =>
  buildFastifyRoute(pizzaMadeContract, handler);

export const buildPizzaMadeRouteHandler = (handler: any) =>
  buildFastifyRouteHandler(pizzaMadeContract, handler);

export type PizzaMadeBody = z.infer<typeof pizzaMadeBodySchema>;
export type PizzaMadeResponse = z.infer<typeof pizzaMadeResponseSchema>;
