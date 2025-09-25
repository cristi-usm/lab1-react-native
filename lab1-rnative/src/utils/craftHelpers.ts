import type { RecipeItem } from "@typeData/types";
import { minecraftRecipes } from "@/data/minecraftRecipes";

export const getMatchedRecipe = (
  cells: (RecipeItem | null)[]
): RecipeItem | null => {
  return (
    minecraftRecipes.find(
      (recipe) =>
        recipe.type === "crafted" &&
        recipe.ingredients?.every(
          (item, index) => (cells[index]?.id ?? null) === (item ?? null)
        )
    ) ?? null
  );
};
