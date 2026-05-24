import { FastifyReply, FastifyRequest } from "fastify";
import {
  ingredientAvailabilityContract,
  type IngredientAvailabilityRequest,
} from "shared/contracts/ingredientAvailability.contract";
import { Controller } from "shared/decorators/Controller.decorator";
import { Post } from "shared/decorators/Route.decorator";
import { IngredientsService } from "./ingridients.service";
import { PizzaIngredientsDto } from "./dto/ingredientsStock.dto";
import { pizzaIngredientsSchema } from "./validation/ingredientsStock.schema";

@Controller({ prefix: "/ingredients" })
export class IngredientsStockController {
  private service = new IngredientsService();

  @Post("/receive")
  receive(
    req: FastifyRequest<{ Body: PizzaIngredientsDto }>,
    reply: FastifyReply,
  ) {
    const parsed = pizzaIngredientsSchema.safeParse(req.body);

    if (!parsed.success) {
      return reply.status(400).send(parsed.error);
    }
    const dto = parsed.data;

    return {
      body: dto,
    };
  }

  @Post("/availability")
  availability(
    req: FastifyRequest<{ Body: IngredientAvailabilityRequest }>,
    reply: FastifyReply,
  ) {
    const parsed = ingredientAvailabilityContract.requestBodySchema.safeParse(
      req.body,
    );

    if (!parsed.success) {
      return reply.status(400).send(parsed.error);
    }

    return this.service.checkAvailability(parsed.data);
  }
}
