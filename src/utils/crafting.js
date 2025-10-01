import recipes from "../data/recipes.json";

/**
 * Găsește rețeta pentru ingredientele date.
 */
export function findRecipe(ingredients) {
  const sortedInput = [...ingredients].sort();
  return (
    recipes.find((r) => {
      const rIngs = Array.isArray(r.ingredients)
        ? r.ingredients
        : Object.entries(r.ingredients).flatMap(([id, qty]) =>
            Array(qty).fill(id)
          );
      return rIngs.sort().join(",") === sortedInput.join(",");
    }) || null
  );
}

/**
 * Elimină ingredientele folosite din inventar (obiect { id: qty })
 */
export function consumeIngredients(inventory, ingredients) {
  const newInv = { ...inventory };
  ingredients.forEach((id) => {
    if (newInv[id]) {
      newInv[id] -= 1;
      if (newInv[id] <= 0) delete newInv[id];
    }
  });
  return newInv;
}

/**
 * Verifică dacă inventarul conține toate ingredientele
 */
export function hasIngredients(inventory, required) {
  const needed = Array.isArray(required)
    ? required.reduce((acc, id) => {
        acc[id] = (acc[id] || 0) + 1;
        return acc;
      }, {})
    : required;

  return Object.entries(needed).every(
    ([id, qty]) => (inventory[id] || 0) >= qty
  );
}
