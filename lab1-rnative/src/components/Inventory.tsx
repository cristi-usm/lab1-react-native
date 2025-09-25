import type { RecipeItem } from "@typeData/types";
import { HandleDropTypes } from "@typeData/handleDropTypes";
import { useInventory } from "@contexts/inventory/UseInventory";
import { useCraft } from "@contexts/craft/useCraft";
import { useDragDrop } from "@hooks/useDragDrop";
import Tile from "./Tile";

import { Box, Typography, Grid } from "@mui/material";

const Inventory = () => {
  const {
    inventory,
    removeItem: removeItemFromInventory,
    moveItemTo,
  } = useInventory();
  const { addItem: addItemToCraft, removeItem: removeItemFromCraft } =
    useCraft();
  const { handleDragStart, handleDrop, handleDragOver } = useDragDrop();

  const handleClick = (item: RecipeItem | null, index: number) => {
    if (!item) return;
    const addedSuccessfully = addItemToCraft(item);
    if (addedSuccessfully) removeItemFromInventory(index);
  };

  const handleDropOnTile = (data: HandleDropTypes) => {
    const { item, fromZone, fromIndex, toIndex } = data;

    if (fromZone === "craft") {
      const evictedItem = moveItemTo(null, toIndex, item);
      if (fromIndex !== null) removeItemFromCraft(fromIndex);

      if (evictedItem) {
        addItemToCraft(evictedItem, fromIndex);
      }
    }
    if (fromZone === "inventory") {
      moveItemTo(fromIndex, toIndex);
    }
    if (fromZone === "resources") {
      moveItemTo(null, toIndex, item);
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      flex={1}
      sx={{
        width: "100%",
        height: "100%",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontWeight: "bold",
          color: "white",
          textAlign: "center",
        }}
      >
        Inventory
      </Typography>

      <Grid
        container
        spacing={1}
        sx={{
          justifyContent: "center",
        }}
      >
        {inventory.map((item, index) => (
          <Grid
            key={index}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Tile
              size={15}
              item={item}
              onClick={() => handleClick(item, index)}
              onDragStart={
                item ? handleDragStart(item, "inventory", index) : undefined
              }
              onDrop={handleDrop(handleDropOnTile, "inventory", index)}
              onDragOver={handleDragOver}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Inventory;
