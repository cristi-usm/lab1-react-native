// Chei pentru localStorage
const INVENTORY_KEY = "crafting_inventory";
const DISCOVERED_KEY = "crafting_discovered";

/**
 * Salvează inventarul în localStorage
 */
export const saveInventory = (inventory) =>
  localStorage.setItem(INVENTORY_KEY, JSON.stringify(inventory));

/**
 * Încarcă inventarul din localStorage
 */
export const loadInventory = () =>
  JSON.parse(localStorage.getItem(INVENTORY_KEY)) || {};

/**
 * Salvează obiectele descoperite
 */
export const saveDiscovered = (discovered) =>
  localStorage.setItem(DISCOVERED_KEY, JSON.stringify(discovered));

/**
 * Încarcă obiectele descoperite
 */
export const loadDiscovered = () =>
  JSON.parse(localStorage.getItem(DISCOVERED_KEY)) || {};

/**
 * Șterge complet progresul jocului
 */
export const resetGame = () => {
  localStorage.removeItem(INVENTORY_KEY);
  localStorage.removeItem(DISCOVERED_KEY);
};

/**
 * Alias pentru compatibilitate cu App.jsx
 */
export const clearState = resetGame;
