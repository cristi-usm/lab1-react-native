import { RecipeItem } from "@typeData/types";
import { ArrowIcon } from "@assets/ArrowIcon";
import Tile from "@components/Tile";

import { Box, Paper } from "@mui/material";

interface ResultProps {
  item: RecipeItem | null;
  onClick: (item: RecipeItem) => void;
}

const Result = ({ item, onClick }: ResultProps) => {
  if (item !== null) console.log("result", item);

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      gap={4}
      height="100%"
    >
      <Box mx={4}>
        <ArrowIcon />
      </Box>

      <Paper
        elevation={3}
        sx={{
          width: 96, // echivalent cu w-24
          height: 96, // echivalent cu h-24
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "2px solid",
          borderColor: "grey.400",
          bgcolor: "background.default",
          borderRadius: 2,
        }}
      >
        <Tile
          item={item}
          size={20}
          onClick={item ? () => onClick(item) : undefined}
        />
      </Paper>
    </Box>
  );
};

export default Result;
