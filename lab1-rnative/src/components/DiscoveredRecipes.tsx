import { useState } from "react";
import { minecraftRecipes } from "@/data/minecraftRecipes";
import { useDiscoveredRecipes } from "@contexts/discovered/useDiscoveredRecipes";
import { useResetGame } from "@hooks/useResetGame";
import { CloseIcon } from "@assets/CloseIcon";
import { ListIcon } from "@assets/ListIcon";
import DiscoveredRecipeCard from "@components/DiscoveredRecipeCard";
import WinGame from "@components/WinGame";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Fab,
  Box,
} from "@mui/material";

const DiscoveredRecipes = () => {
  const { discovered } = useDiscoveredRecipes();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { resetGame } = useResetGame();

  const winnedGame = discovered.find(
    (item) => item.id === minecraftRecipes.length
  );

  return (
    <>
      {/* Floating button to open dialog */}
      <Fab
        color="primary"
        onClick={() => setIsOpen(true)}
        sx={{
          position: "fixed",
          bottom: 24,
          left: 24,
          bgcolor: "#4caf50",
          "&:hover": { bgcolor: "#66bb6a" },
          border: "3px solid #2e7d32",
          borderRadius: 0,
          fontFamily: '"Press Start 2P", monospace',
        }}
      >
        <ListIcon />
      </Fab>

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            border: "4px solid #3c8527",
            borderRadius: 0,
            backgroundColor: "#e5e1d5",
            fontFamily: '"Press Start 2P", monospace',
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#c6a664",
            borderBottom: "4px solid #3c8527",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Discovered Recipes
          </Typography>
          <IconButton onClick={() => setIsOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {discovered.length === 0 ? (
            <Typography sx={{ color: "#555" }}>
              No discovered recipes yet.
            </Typography>
          ) : (
            <Box display="flex" flexDirection="column" gap={2}>
              {discovered.map((recipe) => (
                <DiscoveredRecipeCard key={recipe.id} item={recipe} />
              ))}
            </Box>
          )}
        </DialogContent>
      </Dialog>

      {/* Win condition */}
      {winnedGame && (
        <WinGame
          open={isOpen}
          onClick={() => {
            resetGame();
            setIsOpen(false);
          }}
        />
      )}
    </>
  );
};

export default DiscoveredRecipes;
