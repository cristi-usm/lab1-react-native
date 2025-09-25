import type { RecipeItem } from "@typeData/types";
import type { HandleDropTypes } from "@typeData/handleDropTypes";
import { useCraft } from "@contexts/craft/useCraft";
import { useInventory } from "@contexts/inventory/UseInventory";
import { useDragDrop } from "@hooks/useDragDrop";
import Tile from "@components/Tile";

import { Box, Typography, Grid } from "@mui/material";

const CraftGrid = ({ cells }: { cells: (RecipeItem | null)[] }) => {
  const { removeItem: removeItemFromCraft, moveItemTo } = useCraft();
  const { addItem: addItemToInventory, removeItem: removeItemFromInventory } =
    useInventory();
  const { handleDrop, handleDragOver, handleDragStart } = useDragDrop();

  const handleDropOnTile = (data: HandleDropTypes) => {
    const { item, fromZone, fromIndex, toIndex } = data;

    if (fromZone === "inventory") {
      const evictedItem = moveItemTo(null, toIndex, item);
      if (fromIndex !== null) removeItemFromInventory(fromIndex);

      if (evictedItem) {
        addItemToInventory(evictedItem, fromIndex);
      }
    }
    if (fromZone === "craft") {
      moveItemTo(fromIndex, toIndex);
    }
  };

  const handleClick = (item: RecipeItem | null, index: number) => {
    if (!item) return;
    const addedSuccessfully = addItemToInventory(item);
    if (addedSuccessfully) removeItemFromCraft(index);
  };

  return (
    <Box
      sx={{
        textAlign: "center",
        backgroundColor: "#c6a664",
        border: "4px solid #3c8527",
        borderRadius: 1,
        fontFamily: '"Press Start 2P", monospace',
      }}
    >
      <Typography
        variant="h6"
        sx={{
          mb: 2,
          fontWeight: "bold",
          color: "#2e2e2e",
          textShadow: "1px 1px #fff",
        }}
      >
        Craft Game
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)", // 3 coloane
          gap: 1,
          width: "fit-content",
          margin: "0 auto",
          backgroundColor: "#8b7d6b",
          border: "2px solid #4a3b2a",
          p: 1,
        }}
      >
        {cells.map((item, index) => (
          <Grid
            spacing={2}
            sx={{
              display: "grid",
              gridColumn: "auto",
            }}
            key={index}
          >
            <Tile
              item={item ?? null}
              size={20}
              onClick={() => handleClick(item, index)}
              onDrop={handleDrop(handleDropOnTile, "craft", index)}
              onDragOver={handleDragOver}
              onDragStart={
                item ? handleDragStart(item, "craft", index) : undefined
              }
            />
          </Grid>
        ))}
      </Box>
    </Box>
  );
};

export default CraftGrid;
