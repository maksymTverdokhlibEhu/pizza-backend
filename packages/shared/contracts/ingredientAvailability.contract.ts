import { buildRestContract } from "@lokalise/api-contracts";
import {
  buildFastifyRoute,
  buildFastifyRouteHandler,
} from "@lokalise/fastify-api-contracts";
import { z } from "zod";

export const ingredientAvailabilityRequestSchema = z.object({
  ingredientIds: z.array(z.number().int().positive()).min(1),
});

export const ingredientAvailabilityMissingIngredientSchema = z.object({
  id: z.number().int().positive(),
});

export const ingredientAvailabilityResponseSchema = z.object({
  available: z.boolean(),
  missing: z.array(ingredientAvailabilityMissingIngredientSchema),
});

const ingredientAvailabilityRestContract = buildRestContract({
  method: "post",
  pathResolver: () => "/ingredients/availability",
  requestBodySchema: ingredientAvailabilityRequestSchema,
  successResponseBodySchema: ingredientAvailabilityResponseSchema,
});

export const ingredientAvailabilityContract = {
  ...ingredientAvailabilityRestContract,
  responsesByStatusCode: {
    200: ingredientAvailabilityResponseSchema,
  },
};

export const buildIngredientAvailabilityRoute = (handler: any) =>
  buildFastifyRoute(ingredientAvailabilityContract, handler);

export const buildIngredientAvailabilityRouteHandler = (handler: any) =>
  buildFastifyRouteHandler(ingredientAvailabilityContract, handler);

export type IngredientAvailabilityRequest = z.infer<
  typeof ingredientAvailabilityRequestSchema
>;
export type IngredientAvailabilityResponse = z.infer<
  typeof ingredientAvailabilityResponseSchema
>;
