import React from "react";

function ItemRow({ id, qty, meta, onDragStart, onDelete }) {
  return (
    <div
      className="flex items-center justify-between bg-gray-50 px-2 py-1 rounded shadow-sm"
      draggable
      onDragStart={(e) => onDragStart(e, id)}
    >
      <div className="flex items-center gap-2">
        <img src={meta?.image} alt={meta?.name || id} className="w-6 h-6" />
        <span>
          {meta?.name || id} x{qty}
        </span>
      </div>
      <button
        onClick={() => onDelete(id)}
        className="text-red-500 hover:text-red-700"
      >
        ✖
      </button>
    </div>
  );
}

export default function Inventory({
  inventory = {},
  resources = [],
  recipes = [],
  onRemove,
}) {
  // Construim metaMap pentru a avea date despre fiecare id
  const metaMap = {};
  resources.forEach((r) => (metaMap[r.id] = r));
  recipes.forEach((r) => (metaMap[r.id] = r));

  function handleDragStart(e, id) {
    e.dataTransfer.setData("text/plain", id);
  }

  // Convertim obiectul inventory în array de elemente pentru map
  const inventoryItems = Object.entries(inventory)
    .filter(([id, qty]) => qty > 0)
    .map(([id, qty]) => ({ id, qty, meta: metaMap[id] }));

  return (
    <div className="bg-white p-3 rounded-lg shadow">
      <h3 className="font-semibold mb-2">Inventar</h3>
      <div className="flex flex-col gap-2 max-h-80 overflow-auto">
        {inventoryItems.length === 0 && (
          <div className="text-gray-500">Inventar gol</div>
        )}
        {inventoryItems.map((item) => (
          <ItemRow
            key={item.id}
            id={item.id}
            qty={item.qty}
            meta={item.meta}
            onDragStart={handleDragStart}
            onDelete={() => onRemove(item.id, item.qty)}
          />
        ))}
      </div>
    </div>
  );
}
