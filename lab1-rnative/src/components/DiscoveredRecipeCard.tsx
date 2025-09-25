import type { RecipeItem } from "@typeData/types";
import { recipeItemIcons } from "@assets/RecipeItemsIcons";
import Tile from "./Tile";

import { Card, CardContent, Typography, Box, Chip, Grid } from "@mui/material";

const DiscoveredRecipeCard = ({ item }: { item: RecipeItem }) => {
  return (
    <Card
      sx={{
        mb: 2,
        backgroundColor: "#d7d3c8", // textură lemn deschis
        border: "4px solid #4a3b2a",
        borderRadius: 0,
        boxShadow: "4px 4px #2e2e2e",
        transition: "0.3s",
        "&:hover": {
          backgroundColor: "#e5e1d5",
        },
        fontFamily: '"Press Start 2P", monospace',
      }}
    >
      <CardContent>
        <Box display="flex" flexDirection="row" alignItems="center" mb={2}>
          <Tile item={item} size={16} onClick={undefined} details={false} />
          <Box ml={2}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 1, color: "#2e2e2e" }}
            >
              {item.name}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              {item.description}
            </Typography>
            <Chip
              label="✅ Discovered"
              sx={{
                bgcolor: "#a4d977",
                color: "#1a3d0c",
                fontWeight: "bold",
                borderRadius: "4px",
                fontSize: "0.7rem",
              }}
            />
          </Box>
        </Box>

        <Box>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: "bold", mb: 1, color: "#2e2e2e" }}
          >
            Ingredients:
          </Typography>
          <Grid container spacing={1}>
            {item.ingredients?.map(
              (ingredientId: number | null, index: number) => (
                <Grid container key={index}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid #5c4b3a",
                      bgcolor: ingredientId ? "#fff" : "#ccc",
                      boxShadow: ingredientId
                        ? "inset 2px 2px #999"
                        : "inset 2px 2px #666",
                    }}
                  >
                    {ingredientId && (
                      <img
                        src={recipeItemIcons[ingredientId]}
                        alt={item.name}
                        style={{
                          width: 32,
                          height: 32,
                          objectFit: "contain",
                        }}
                      />
                    )}
                  </Box>
                </Grid>
              )
            )}
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DiscoveredRecipeCard;
