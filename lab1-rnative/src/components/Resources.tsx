import { minecraftRecipes } from "@/data/minecraftRecipes";
import type { RecipeItem } from "@typeData/types";
import { useDragDrop } from "@hooks/useDragDrop";
import { useInventory } from "@contexts/inventory/UseInventory";
import Tile from "./Tile";

import { Paper, Typography, Stack } from "@mui/material";

const Resources = () => {
  const { handleDragStart, handleDragOver } = useDragDrop();
  const { addItem: addItemToInventory } = useInventory();

  const primaryIngredients = minecraftRecipes.filter(
    (item: RecipeItem) => item.type === "primary"
  );

  return (
    <Paper
      elevation={3}
      sx={{
        borderRadius: 3,
        border: "2px solid",
        borderColor: "grey.400",
        bgcolor: "background.default",
        textAlign: "center",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontFamily: '"Press Start 2P", monospace',
        }}
      >
        Resources
      </Typography>

      <Stack mb={2} gap={0} spacing={2} alignItems="center">
        {primaryIngredients.map((item, index) => (
          <Tile
            size={20}
            key={index}
            item={item}
            onClick={() => addItemToInventory(item)}
            onDragOver={handleDragOver}
            onDragStart={handleDragStart(item, "resources", index)}
          />
        ))}
      </Stack>
    </Paper>
  );
};

export default Resources;
