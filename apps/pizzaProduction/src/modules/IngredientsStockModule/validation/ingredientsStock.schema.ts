import { z } from "zod";

export const ingredientItemSchema = z.object({
  name: z.string().optional(),
  unit: z.string().optional(),
});

export const pizzaIngredientsSchema = z
  .object({
    dough: z.array(ingredientItemSchema).optional(),
    sauces: z.array(ingredientItemSchema).optional(),
    cheeses: z.array(ingredientItemSchema).optional(),
    meats: z.array(ingredientItemSchema).optional(),
    vegetables: z.array(ingredientItemSchema).optional(),
    spices: z.array(ingredientItemSchema).optional(),
  })
  .refine(
    (data) => {
      const filled = Object.values(data).filter(
        (v) => v !== undefined && v.length > 0,
      );
      return filled.length >= 1;
    },
    {
      message: "At least one category must be provided",
    },
  );

export type IngredientItem = z.infer<typeof ingredientItemSchema>;
export type PizzaIngredients = z.infer<typeof pizzaIngredientsSchema>;
