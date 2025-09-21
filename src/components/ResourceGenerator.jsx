import React from "react";

export default function ResourceGenerator({ resources, onGenerate }) {
  return (
    <div className="bg-white p-3 rounded-lg shadow">
      <h3 className="font-semibold mb-2">Generator Resurse</h3>
      <div className="flex flex-wrap gap-2">
        {resources.map((r) => (
          <button
            key={r.id}
            onClick={() => onGenerate(r.id, 1)}
            className="flex items-center gap-2 px-2 py-1 bg-blue-100 hover:bg-blue-200 rounded"
          >
            <span>{r.icon}</span> {r.name}
          </button>
        ))}
      </div>
    </div>
  );
}
