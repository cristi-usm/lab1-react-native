import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import InventoryProvider from "@contexts/inventory/InventoryProvider";
import { CraftProvider } from "@contexts/craft/CraftProvider";
import { DiscoveredRecipesProvider } from "@contexts/discovered/DiscoveredRecipesProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <InventoryProvider>
      <DiscoveredRecipesProvider>
        <CraftProvider>
          <App />
        </CraftProvider>
      </DiscoveredRecipesProvider>
    </InventoryProvider>
  </StrictMode>
);
