import { FastifyReply, FastifyRequest } from "fastify";
import { Controller } from "src/shared/core/decorators/Controller.decorator";
import { Post } from "src/shared/core/decorators/Route.decorator";
import { PizzaIngredientsDto } from "./dto/ingredientsStock.dto";
import { pizzaIngredientsSchema } from "./validation/ingredientsStock.schema";

@Controller({ prefix: "/ingredients" })
export class IngredientsStockController {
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
}
