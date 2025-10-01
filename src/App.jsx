import React, { useEffect, useState } from "react";
import Inventory from "./components/Inventory";
import CraftingArea from "./components/CraftingArea";
import DiscoveryPanel from "./components/DiscoveryPanel";
import ResourceGenerator from "./components/ResourceGenerator";
import {
  loadInventory,
  saveInventory,
  loadDiscovered,
  saveDiscovered,
  clearState,
} from "./utils/storage";

import resourcesData from "./data/resources.json";
import recipesData from "./data/recipes.json";

const DEFAULT_STATE = {
  inventory: {},
  discovered: {},
};

export default function App() {
  const [state, setState] = useState(() => ({
    inventory: loadInventory(),
    discovered: loadDiscovered(),
  }));

  const [recipes] = useState(recipesData);
  const [resources] = useState(resourcesData);
  const [message, setMessage] = useState("");

  useEffect(() => {
    saveInventory(state.inventory);
    saveDiscovered(state.discovered);
  }, [state]);

  function addToInventory(id, qty = 1) {
    setState((prev) => {
      const inv = { ...prev.inventory };
      inv[id] = (inv[id] || 0) + qty;
      return { ...prev, inventory: inv };
    });
  }

  function removeFromInventory(id, qty = 1) {
    setState((prev) => {
      const inv = { ...prev.inventory };
      inv[id] = (inv[id] || 0) - qty;
      if (inv[id] <= 0) delete inv[id];
      return { ...prev, inventory: inv };
    });
  }

  function discoverItem(id) {
    setState((prev) => ({
      ...prev,
      discovered: { ...prev.discovered, [id]: true },
    }));
  }

  function onCraftSuccess(item, isFinal) {
    addToInventory(item.id, 1);
    discoverItem(item.id);
    setMessage(`✅ Ai creat: ${item.name}`);
    if (isFinal) {
      setMessage(`🎉 VICTORIE! Ai creat obiectul final: ${item.name}`);
    }
  }

  function resetGame() {
    clearState(); // srege progresul din localStorage
    setState(DEFAULT_STATE); // resetează starea în memorie
    setMessage("🔄 Joc resetat.");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col gap-4">
      <header className="flex justify-between items-center bg-white shadow p-4 rounded-lg">
        <h1 className="text-2xl font-bold">Crafting Game</h1>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          onClick={resetGame}
        >
          Reset
        </button>
      </header>

      <main className="flex flex-1 gap-4">
        <section className="w-1/4 flex flex-col gap-4">
          <ResourceGenerator
            resources={resources}
            onGenerate={addToInventory}
          />
          <Inventory
            inventory={state.inventory}
            resources={resources}
            recipes={recipes}
            onRemove={removeFromInventory}
          />
        </section>

        <section className="flex-1 flex flex-col">
          <CraftingArea
            inventory={state.inventory}
            recipes={recipes}
            onCraftSuccess={onCraftSuccess}
            onConsume={(newInv) =>
              setState((prev) => ({ ...prev, inventory: newInv }))
            }
          />
          <div className="mt-4 text-green-700 font-semibold">{message}</div>
        </section>

        <section className="w-1/4">
          <DiscoveryPanel discovered={state.discovered} recipes={recipes} />
        </section>
      </main>
    </div>
  );
}
