import { ReadyToCraftRecipe } from "@components/ReadyToCraftRecipe";
import { useDiscoveredRecipes } from "@contexts/discovered/useDiscoveredRecipes";
import { getCraftableItems } from "@utils/getCraftableItems";

import { Box, Typography, Stack, Paper } from "@mui/material";

const RecipeList = () => {
  const { discovered } = useDiscoveredRecipes();
  const readyToCraftItems = getCraftableItems(discovered);

  return (
    <Paper
      elevation={4}
      sx={{
        p: 2,
        borderRadius: 3,
        bgcolor: "background.default",
        border: "2px solid",
        borderColor: "grey.400",
      }}
    >
      <Typography
        variant="h6"
        align="center"
        sx={{
          fontWeight: "bold",
          fontFamily: '"Press Start 2P", monospace',
        }}
      >
        Ready to craft
      </Typography>

      <Stack spacing={2} mt={2}>
        {readyToCraftItems.map((item) => (
          <ReadyToCraftRecipe key={item.id} recipe={item} />
        ))}
      </Stack>
    </Paper>
  );
};

export default RecipeList;
