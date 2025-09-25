import type { RecipeItem } from "@typeData/types";
import Tile from "@components/Tile";

import { Card, CardContent, Typography, Box } from "@mui/material";

type NewRecipeProps = {
  recipe: RecipeItem;
};

export const ReadyToCraftRecipe = ({ recipe }: NewRecipeProps) => {
  return (
    <Card
      sx={{
        display: "flex",
        gap: 2,
        alignItems: "center",
        p: 1.5,
        borderRadius: 2,
        boxShadow: 3,
        bgcolor: "background.paper",
        border: "2px dashed",
        borderColor: "success.light",
      }}
    >
      <Tile item={recipe} size={14} />

      <CardContent sx={{ p: 0 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: "bold",
            fontFamily: '"Press Start 2P", monospace',
            mb: 0.5,
          }}
        >
          {recipe.name}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
          }}
        >
          {recipe.description}
        </Typography>
      </CardContent>
    </Card>
  );
};
