export class IngredientItemDto {
  name?: string;
  unit?: string;
}

export class PizzaIngredientsDto {
  dough?: IngredientItemDto[];
  sauces?: IngredientItemDto[];
  cheeses?: IngredientItemDto[];
  meats?: IngredientItemDto[];
  vegetables?: IngredientItemDto[];
  spices?: IngredientItemDto[];
}
