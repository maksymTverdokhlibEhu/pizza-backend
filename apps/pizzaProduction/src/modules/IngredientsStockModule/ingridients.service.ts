import { inArray } from "drizzle-orm";
import type { IngredientAvailabilityRequest } from "shared/contracts/ingredientAvailability.contract";
import { db } from "../../db";
import { ingredients } from "../../db/schema";

export class IngredientsService {
  async checkAvailability(
    request: IngredientAvailabilityRequest,
  ): Promise<{ available: boolean; missing: { id: number }[] }> {
    const { ingredientIds } = request;

    const rows = await db
      .select({ id: ingredients.id })
      .from(ingredients)
      .where(inArray(ingredients.id, ingredientIds));

    const availableIds = new Set(rows.map((row) => row.id));
    const missing = ingredientIds
      .filter((id) => !availableIds.has(id))
      .map((id) => ({ id }));

    return {
      available: missing.length === 0,
      missing,
    };
  }
}