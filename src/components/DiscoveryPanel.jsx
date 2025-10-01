import React from "react";

export default function DiscoveryPanel({ discovered = {}, recipes = [] }) {
  const discoveredList = recipes.filter((r) => discovered[r.id]).map((r) => r);

  return (
    <div className="bg-white p-3 rounded-lg shadow">
      <h3 className="font-semibold mb-2">Panoul Descoperire</h3>
      {discoveredList.length === 0 && (
        <div className="text-gray-500">Nimic descoperit încă.</div>
      )}
      <ul className="flex flex-col gap-2">
        {discoveredList.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-2 bg-gray-50 px-2 py-1 rounded"
          >
            <img src={item.image} alt={item.name} className="w-6 h-6" />
            <div>
              <div className="font-medium">{item.name}</div>
              <div className="text-sm text-gray-500">{item.description}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
