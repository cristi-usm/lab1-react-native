import React, { useState, useMemo } from "react";
import {
  findRecipe,
  consumeIngredients,
  hasIngredients,
} from "../utils/crafting";

export default function CraftingArea({
  inventory,
  recipes,
  onCraftSuccess,
  onConsume,
}) {
  const [placed, setPlaced] = useState({});

  function handleDrop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (!id) return;
    setPlaced((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  function removePlaced(id) {
    setPlaced((prev) => {
      const copy = { ...prev };
      copy[id] -= 1;
      if (copy[id] <= 0) delete copy[id];
      return copy;
    });
  }

  const validRecipes = useMemo(() => {
    return recipes.filter((r) => {
      const needed = Array.isArray(r.ingredients)
        ? r.ingredients.reduce((acc, id) => {
            acc[id] = (acc[id] || 0) + 1;
            return acc;
          }, {})
        : r.ingredients;

      for (const [ing, qty] of Object.entries(needed)) {
        if ((placed[ing] || 0) < qty) return false;
      }
      return true;
    });
  }, [placed, recipes]);

  function confirmCraft(recipe) {
    if (!hasIngredients(inventory, recipe.ingredients)) {
      alert("Nu ai suficiente resurse în inventar!");
      return;
    }
    const newInv = consumeIngredients(
      inventory,
      Array.isArray(recipe.ingredients)
        ? recipe.ingredients
        : Object.keys(recipe.ingredients)
    );
    onConsume(newInv);
    onCraftSuccess(recipe, recipe.isFinal);
    setPlaced({});
  }

  return (
    <div className="bg-white p-3 rounded-lg shadow flex-1">
      <h3 className="font-semibold mb-2">Zona de Crafting</h3>
      <div
        className="min-h-[120px] border-2 border-dashed border-gray-300 rounded p-2 flex flex-wrap gap-2"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {Object.keys(placed).length === 0 && (
          <div className="text-gray-400">Trage ingrediente aici</div>
        )}
        {Object.entries(placed).map(([id, qty]) => (
          <div
            key={id}
            className="bg-blue-100 px-2 py-1 rounded flex items-center gap-2"
          >
            <span>{id}</span>
            <span>x{qty}</span>
            <button onClick={() => removePlaced(id)} className="text-red-500">
              –
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <h4 className="font-semibold">Rețete detectate</h4>
        {validRecipes.length === 0 && (
          <div className="text-gray-400">Niciuna</div>
        )}
        <div className="flex flex-col gap-2 mt-2">
          {validRecipes.map((r) => (
            <div
              key={r.id}
              className="flex justify-between items-center bg-gray-50 px-2 py-1 rounded"
            >
              <div className="flex items-center gap-2">
                <img src={r.image} alt={r.name} className="w-6 h-6" />
                <div>
                  <div className="font-medium">{r.name}</div>
                  <div className="text-sm text-gray-500">{r.description}</div>
                </div>
              </div>
              <button
                onClick={() => confirmCraft(r)}
                className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
              >
                Confirmă
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
