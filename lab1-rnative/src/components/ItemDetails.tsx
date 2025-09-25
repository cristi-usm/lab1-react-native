import { RecipeItem } from "@typeData/types";
import Tile from "./Tile";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

interface ItemDetailsProps {
  item: RecipeItem;
  onClose: () => void;
}

const ItemDetails = ({ item, onClose }: ItemDetailsProps) => {
  if (!item) return null;

  return (
    <Dialog
      open={Boolean(item)}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          bgcolor: "background.paper",
          border: "3px solid #cfcfcf",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "background.default",
          fontFamily: '"Press Start 2P", monospace',
          fontSize: "0.9rem",
          fontWeight: "bold",
        }}
      >
        Item Details
        <IconButton onClick={onClose} size="small">
          Close
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
          <Tile item={item} size={24} onClick={undefined} details={false} />

          <Card
            sx={{
              mt: 2,
              border: "3px solid #a5d6a7",
              bgcolor: "success.lighter",
              borderRadius: 2,
              width: "100%",
              maxWidth: 400,
              textAlign: "center",
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Press Start 2P", monospace',
                  mb: 2,
                }}
              >
                {item.name}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontStyle: "italic",
                }}
              >
                {item.description}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ItemDetails;
