import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import {
  buildIngredientAvailabilityRoute,
  buildIngredientAvailabilityRouteHandler,
  type IngredientAvailabilityRequest,
} from "shared/contracts/ingredientAvailability.contract";

import { IngridientsService } from "./ingridients.service";

export class IngridientsController {
  constructor(private ingridientsService: IngridientsService) {}

  register(app: FastifyInstance) {
    app.route(
      buildIngredientAvailabilityRoute(
        buildIngredientAvailabilityRouteHandler(
          async (
            req: FastifyRequest<{ Body: IngredientAvailabilityRequest }>,
            reply: FastifyReply,
          ) => {
            const result = await this.ingridientsService.check(req.body);

            return reply.status(result.status).send(result.body);
          },
        ),
      ),
    );
  }
}