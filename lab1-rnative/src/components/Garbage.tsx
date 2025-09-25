import { useState } from "react";
import { HandleDropTypes } from "@typeData/handleDropTypes";
import { useInventory } from "@contexts/inventory/UseInventory";
import { useCraft } from "@contexts/craft/useCraft";
import { useResetGame } from "@hooks/useResetGame";
import { useDragDrop } from "@hooks/useDragDrop";
import { IconTrash, IconReset } from "@assets/TrashIcons";

import { Box, Typography, Button, Stack } from "@mui/material";

const Garbage = () => {
  const { removeItem: removeItemFromInventory, clearInventory } =
    useInventory();
  const { removeItem: removeItemFromCraft } = useCraft();
  const { handleDrop, handleDragOver } = useDragDrop();
  const { resetGame } = useResetGame();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDropOnGarbage = (data: HandleDropTypes) => {
    const { fromZone, fromIndex } = data;
    if (fromZone === "craft" && fromIndex !== null) {
      removeItemFromCraft(fromIndex);
    }
    if (fromZone === "inventory" && fromIndex !== null) {
      removeItemFromInventory(fromIndex);
    }
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
      <Box
        onDrop={(e) => {
          handleDrop(handleDropOnGarbage, "garbage")(e);
          setIsDragOver(false);
        }}
        onDragOver={(e) => {
          handleDragOver(e);
          setIsDragOver(true);
        }}
        onDragEnter={() => setIsDragOver(true)}
        onDragLeave={() => setIsDragOver(false)}
        sx={{
          width: 144,
          height: 144,
          p: 2,
          borderRadius: 2,
          border: "3px dashed #8b0000",
          backgroundColor: isDragOver ? "#f28b82" : "#fddede",
          boxShadow: "4px 4px #600000",
          transition: "all 0.2s",
          textAlign: "center",
          fontFamily: '"Press Start 2P", monospace',
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            color: "#600000",
            fontWeight: "bold",
          }}
        >
          Garbage
        </Typography>
      </Box>

      {/* Butoane control */}
      <Stack spacing={1} width="100%" alignItems="center">
        <Button
          variant="contained"
          color="error"
          startIcon={<IconTrash />}
          onClick={() => clearInventory()}
          sx={{
            borderRadius: 0,
            fontFamily: '"Press Start 2P", monospace',
          }}
        >
          Clear Inventory
        </Button>
        <Button
          variant="outlined"
          color="error"
          startIcon={<IconReset />}
          onClick={() => resetGame()}
          sx={{
            borderRadius: 0,
            fontFamily: '"Press Start 2P", monospace',
          }}
        >
          Reset Game
        </Button>
      </Stack>
    </Box>
  );
};

export default Garbage;
