import { useEffect, useState } from "react";
import { Box, Container } from "@mui/material";
import { RecipeItem } from "@typeData/types";
import { useDiscoveredRecipes } from "@contexts/discovered/useDiscoveredRecipes";
import { useCraft } from "@contexts/craft/useCraft";
import { useInventory } from "@/contexts/inventory/UseInventory";
import { getMatchedRecipe } from "@utils/craftHelpers";
import CraftGrid from "@components/CraftGrid";
import Result from "@components/Result";

const CraftArea = () => {
  const { cells, clearGrid } = useCraft();
  const [result, setResult] = useState<RecipeItem | null>(null);
  const { addItem: handleAddToInventory } = useInventory();
  const { addDiscovered } = useDiscoveredRecipes();

  const handleClick = (item: RecipeItem) => {
    handleAddToInventory(item);
    setResult(null);
    clearGrid();
    addDiscovered(item);
  };

  useEffect(() => {
    const matched = getMatchedRecipe(cells);
    setResult(matched ?? null);
  }, [cells]);

  return (
    <Box
      sx={{
        display: "flex",
        gap: 3,
        p: 3,
        alignItems: "center",
        justifyContent: "center",
        fontFamily: '"Press Start 2P", monospace',
        backgroundColor: "#7a4f28",
        border: "4px solid #3c8527",
        borderRadius: 2,
        width: "fit-content",
        height: "fit-content",
        mx: "auto",
      }}
    >
      <CraftGrid cells={cells} />
      <Result item={result} onClick={handleClick} />
    </Box>
  );
};

export default CraftArea;
