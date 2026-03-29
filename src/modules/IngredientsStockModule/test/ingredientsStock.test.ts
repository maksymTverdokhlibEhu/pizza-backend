import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { AppModule } from "../../AppModule/index";
import { IngredientsStockController } from "../ingredientsStock.controller";

describe("IngredientsStockController - POST /receive", () => {
  let app: AppModule;

  beforeAll(async () => {
    app = new AppModule(3000);
    (IngredientsStockController as any).register(app.fastify);
  });

  afterAll(async () => {
    await app.fastify.close();
  });

  it("should return 400 with invalid body", async () => {
    const response = await app.fastify.inject({
      method: "POST",
      url: "/ingredients/receive",
      payload: { test: "something" },
    });

    expect(response.statusCode).toBe(400);
  });

  it("should return 200 with valid body containing dough", async () => {
    const response = await app.fastify.inject({
      method: "POST",
      url: "/ingredients/receive",
      payload: {
        dough: [
          {
            name: "Something",
            unit: "Kg",
          },
        ],
      },
    });

    expect(response.statusCode).toBe(200);
  });
});
