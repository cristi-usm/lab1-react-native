import { useEffect, useMemo, useState } from "react";
import "./App.css";
import type { DragData, Item, ItemId, Recipe, Resource, Slot } from "./types";
import resourcesJson from "./data/resources.json";
import recipesJson from "./data/recipes.json";

type Persist = {
  inventory: (Item | null)[];
  discovered: ItemId[];
};

const INVENTORY_SLOTS = 30; // 10 x 3 grid
const lsKey = (k: string) => `cm_${k}`;

function readPersist(): Persist | null {
  try {
    const raw = localStorage.getItem(lsKey("persist"));
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function writePersist(persist: Persist) {
  localStorage.setItem(lsKey("persist"), JSON.stringify(persist));
}

const RESOURCES: Resource[] = resourcesJson.resources.map((r) => ({
  ...r,
  spawnable: true as const,
}));
const ALL_RECIPES: Recipe[] = recipesJson;
const RECIPES: Recipe[] = (ALL_RECIPES as Recipe[]).filter((r) => !r.disabled);

function findItemMeta(id: ItemId): Item | null {
  const res = RESOURCES.find((r) => r.id === id);
  if (res) return res;
  const rec = ALL_RECIPES.find((r) => r.output.id === id);
  return rec ? rec.output : null;
}

function glyphFor(item?: Item | null): string {
  if (!item) return "";
  return item.emoji ?? item.name?.[0] ?? "";
}

function emptySlots(n: number): Slot[] {
  return Array.from({ length: n }, () => ({ item: null }));
}

function App() {
  const initial = useMemo(() => readPersist(), []);
  const [inventory, setInventory] = useState<Slot[]>(
    initial?.inventory?.slice(0, INVENTORY_SLOTS).map((i) => ({ item: i })) ??
      emptySlots(INVENTORY_SLOTS)
  );
  const [discovered, setDiscovered] = useState<Set<ItemId>>(
    () => new Set(initial?.discovered ?? RESOURCES.map((r) => r.id))
  );
  const [craftGrid, setCraftGrid] = useState<Slot[]>(emptySlots(9));
  const [preview, setPreview] = useState<Item | null>(null);
  const [victory, setVictory] = useState<boolean>(false);

  useEffect(() => {
    // persist changes
    writePersist({
      inventory: inventory.map((s) => s.item),
      discovered: Array.from(discovered),
    });
  }, [inventory, discovered]);

  // check crafting
  useEffect(() => {
    const gridIds = craftGrid.map((s) => s.item?.id ?? null);
    const matches = RECIPES.find((rec) => patternMatches(rec.pattern, gridIds));
    setPreview(matches?.output ?? null);
  }, [craftGrid]);

  function patternMatches(
    pattern: (ItemId | null)[][],
    flatGrid: (ItemId | null)[]
  ) {
    // pattern is 3x3
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const need = pattern[r][c];
        const have = flatGrid[r * 3 + c];
        if (need !== have) return false;
      }
    }
    return true;
  }

  function handleDrop(
    to: { kind: "inventory" | "craft"; index: number },
    ev: React.DragEvent
  ) {
    ev.preventDefault();
    const raw = ev.dataTransfer.getData("application/x-craft-item");
    if (!raw) return;
    const data = JSON.parse(raw) as DragData;

    if (to.kind === "inventory") {
      if (data.kind === "spawn") {
        setInventory((prev) => {
          if (prev[to.index].item) return prev;
          const meta = findItemMeta(data.itemId);
          if (!meta) return prev;
          const n = prev.slice();
          n[to.index] = { item: meta };
          return n;
        });
      } else if (data.kind === "inventory") {
        setInventory((prev) => {
          const n = prev.slice();
          const a = n[data.index];
          const b = n[to.index];
          n[to.index] = a;
          n[data.index] = b;
          return n;
        });
      } else if (data.kind === "craft") {
        const fromItem = craftGrid[data.index].item;
        setCraftGrid((cg) => {
          const n = cg.slice();
          n[data.index] = { item: inventory[to.index].item };
          return n;
        });
        setInventory((inv) => {
          const n = inv.slice();
          n[to.index] = { item: fromItem };
          return n;
        });
      }
    } else {
      // drop into craft grid slot
      if (data.kind === "spawn") {
        setCraftGrid((prev) => {
          if (prev[to.index].item) return prev;
          const meta = findItemMeta(data.itemId);
          if (!meta) return prev;
          const n = prev.slice();
          n[to.index] = { item: meta };
          return n;
        });
      } else if (data.kind === "craft") {
        setCraftGrid((prev) => {
          const n = prev.slice();
          const a = n[data.index];
          const b = n[to.index];
          n[to.index] = a;
          n[data.index] = b;
          return n;
        });
      } else if (data.kind === "inventory") {
        const fromItem = inventory[data.index].item;
        setInventory((inv) => {
          const n = inv.slice();
          n[data.index] = { item: craftGrid[to.index].item };
          return n;
        });
        setCraftGrid((cg) => {
          const n = cg.slice();
          n[to.index] = { item: fromItem };
          return n;
        });
      }
    }
  }

  function onDragStart(data: DragData) {
    return (ev: React.DragEvent) => {
      ev.dataTransfer.setData("application/x-craft-item", JSON.stringify(data));
      ev.dataTransfer.effectAllowed = "move";
    };
  }

  function onDragOver(ev: React.DragEvent) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "move";
  }

  function clearInventory() {
    setInventory(emptySlots(INVENTORY_SLOTS));
  }
  function resetGame() {
    localStorage.removeItem(lsKey("persist"));
    setInventory(emptySlots(INVENTORY_SLOTS));
    setCraftGrid(emptySlots(9));
    setDiscovered(new Set(RESOURCES.map((r) => r.id)));
    setPreview(null);
    setVictory(false);
  }

  function placeInFirstEmptySlot(item: Item): boolean {
    const emptyIdx = inventory.findIndex((s) => !s.item);
    if (emptyIdx === -1) return false;
    setInventory((prev) => {
      const n = prev.slice();
      n[emptyIdx] = { item };
      return n;
    });
    return true;
  }

  function craftNow() {
    if (!preview) return;
    // need empty inventory slot
    const ok = placeInFirstEmptySlot(preview);
    if (!ok) {
      alert("No empty inventory slot available.");
      return;
    }
    // consume craft grid
    setCraftGrid(emptySlots(9));
    // mark discovered
    setDiscovered((d) => new Set([...Array.from(d), preview.id]));
    // victory check
    const rec = RECIPES.find((r) => r.output.id === preview.id);
    if (rec?.output?.isFinal) setVictory(true);
    setPreview(null);
  }

  const craftableByDiscovery = useMemo(() => {
    const have = discovered;
    return RECIPES.filter(
      (r) => isCraftableWithDiscovery(r, have) && !have.has(r.output.id)
    );
  }, [discovered]);

  const unlockedRecipes = useMemo(
    () => RECIPES.filter((r) => discovered.has(r.output.id)),
    [discovered]
  );

  const [showUnlocked, setShowUnlocked] = useState(false);

  function isCraftableWithDiscovery(recipe: Recipe, have: Set<ItemId>) {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const id = recipe.pattern[r][c];
        if (!id) continue;
        if (!have.has(id)) return false;
      }
    }
    return true;
  }

  return (
    <div className="layout">
      {/* Resources left */}
      <div className="left-panel panel">
        <div className="section-title">Resources</div>
        <div className="resources-grid">
          {RESOURCES.map((r) => (
            <div
              key={r.id}
              className="resource"
              onDragStart={onDragStart({ kind: "spawn", itemId: r.id })}
              onClick={() => {
                const meta = findItemMeta(r.id);
                if (!meta) return;
                const ok = placeInFirstEmptySlot(meta);
                if (!ok) alert("No empty inventory slot available.");
              }}
              draggable
              title={`${r.name} (drag to spawn)`}
            >
              <span style={{ fontSize: 28 }}>{glyphFor(r)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Crafting center */}
      <div className="crafting-wrap">
        <div className="crafting panel">
          <h3>Crafting</h3>
          <div className="grid3">
            {craftGrid.map((slot, i) => (
              <div
                key={i}
                className={`slot ${slot.item ? "" : "empty"}`}
                onDrop={(ev) => handleDrop({ kind: "craft", index: i }, ev)}
                onDragOver={onDragOver}
                onDragStart={
                  slot.item
                    ? onDragStart({
                        kind: "craft",
                        index: i,
                        itemId: slot.item.id,
                      })
                    : undefined
                }
                draggable={!!slot.item}
                title={slot.item?.name}
              >
                {glyphFor(slot.item)}
              </div>
            ))}
          </div>
        </div>
        <div className="arrow">-&gt;</div>
        <div
          className="result-preview panel"
          onClick={preview ? craftNow : undefined}
          title={preview ? `Craft ${preview.name}` : "Place items to craft"}
        >
          <div style={{ fontSize: 28, opacity: preview ? 1 : 0.35 }}>
            {glyphFor(preview) || "?"}
          </div>
        </div>
      </div>

      {/* Discover panel */}
      <div className="panel discover">
        <div className="section-title">Discoveries</div>
        {craftableByDiscovery.map((r) => (
          <div className="discover-item" key={r.id}>
            <div className="emoji" title={r.name}>
              {glyphFor(r.output)}
            </div>
            <div>
              <div style={{ fontWeight: 600 }}>{r.output.name}</div>
              <div style={{ color: "#64748b", fontSize: 12 }}>
                Ready to craft
              </div>
            </div>
            <span className="badge">Ready</span>
          </div>
        ))}
      </div>

      {/* Inventory bottom */}
      <div className="inventory-wrap">
        <div className="inventory panel">
          <h4>Inventory</h4>
          <div className="inventory-grid">
            {inventory.map((slot, i) => (
              <div
                key={i}
                className={`slot ${slot.item ? "" : "empty"}`}
                onDrop={(ev) => handleDrop({ kind: "inventory", index: i }, ev)}
                onDragOver={onDragOver}
                onDragStart={
                  slot.item
                    ? onDragStart({
                        kind: "inventory",
                        index: i,
                        itemId: slot.item.id,
                      })
                    : undefined
                }
                draggable={!!slot.item}
                title={slot.item?.name}
              >
                {glyphFor(slot.item)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Garbage + actions */}
      <div className="panel garbage">
        <div className="label">Garbage</div>
        <div
          style={{ height: "100%", minHeight: 320 }}
          onDragOver={onDragOver}
          onDrop={(ev) => {
            const raw = ev.dataTransfer.getData("application/x-craft-item");
            if (!raw) return;
            const data = JSON.parse(raw) as DragData;
            if (data.kind === "inventory") {
              setInventory((prev) => {
                const n = prev.slice();
                n[data.index] = { item: null };
                return n;
              });
            } else if (data.kind === "craft") {
              setCraftGrid((prev) => {
                const n = prev.slice();
                n[data.index] = { item: null };
                return n;
              });
            }
          }}
        />
      </div>

      <div className="actions">
        <button className="btn btn-danger" onClick={clearInventory}>
          Clear Inventory
        </button>
        <button className="btn btn-dark" onClick={resetGame}>
          Reset Game
        </button>
      </div>

      {/*  Open unlocked recipets */}
      <button
        className="fab"
        title="Unlocked recipes"
        onClick={() => setShowUnlocked(true)}
      >
        ☰
      </button>

      {showUnlocked && (
        <div className="victory" onClick={() => setShowUnlocked(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0 }}>Unlocked Recipes</h3>
            <div className="recipes-list">
              {unlockedRecipes.length === 0 && (
                <div style={{ color: "#6b7280" }}>No recipes unlocked yet.</div>
              )}
              {unlockedRecipes.map((r) => (
                <div key={r.id} className="recipe-tile">
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      className="slot"
                      style={{ width: 36, height: 36, fontSize: 18 }}
                    >
                      {glyphFor(r.output)}
                    </div>
                    <div style={{ fontWeight: 600 }}>{r.output.name}</div>
                  </div>
                  <div className="mini-grid">
                    {r.pattern.flat().map((cell, idx) => (
                      <div
                        key={idx}
                        className="mini-cell"
                        title={cell ?? "Empty"}
                      >
                        {cell ? glyphFor(findItemMeta(cell)) : ""}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, textAlign: "right" }}>
              <button className="btn" onClick={() => setShowUnlocked(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {victory && (
        <div className="victory" onClick={() => setVictory(false)}>
          <div className="victory-card panel">
            <h2>Congrats!</h2>
            <p>You crafted the final item.</p>
            <button className="btn" onClick={() => setVictory(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
