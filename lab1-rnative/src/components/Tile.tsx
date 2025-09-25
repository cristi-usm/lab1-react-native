import { useState } from "react";
import type { RecipeItem } from "@typeData/types";
import ItemDetails from "@components/ItemDetails";

import { Paper } from "@mui/material";

interface TileProps {
  item: RecipeItem | null;
  size?: number;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver?: (e: React.DragEvent<HTMLDivElement>) => void;
  details?: boolean;
}

const Tile = ({
  item,
  size = 16,
  onClick,
  onDragStart,
  onDrop,
  onDragOver,
  details = true,
}: TileProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <Paper
        elevation={4}
        title={item?.name}
        sx={{
          width: `${size * 4}px`,
          height: `${size * 4}px`,
          border: "2px solid",
          borderColor: isDragOver ? "primary.main" : "grey.400",
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.paper",
          cursor: "pointer",
          transition: "transform 0.2s ease-in-out",
          transform: isDragOver ? "scale(1.05)" : "scale(1)",
          "&:hover": {
            transform: "scale(1.05)",
          },
        }}
        onClick={onClick}
        onContextMenu={(e) => {
          e.preventDefault();
          if (details && item) {
            setShowDetails(true);
          }
        }}
        draggable={!!onDragStart}
        onDragStart={onDragStart}
        onDrop={(e) => {
          if (onDrop) onDrop(e);
          setIsDragOver(false);
        }}
        onDragOver={(e) => {
          if (onDragOver) onDragOver(e);
          setIsDragOver(true);
        }}
        onDragEnter={() => setIsDragOver(true)}
        onDragLeave={() => setIsDragOver(false)}
      >
        {item && (
          <img
            src={item.icon}
            alt={item.name}
            style={{
              width: "80%",
              height: "80%",
              objectFit: "contain",
              pointerEvents: "none",
            }}
          />
        )}
      </Paper>

      {showDetails && item && (
        <ItemDetails item={item} onClose={() => setShowDetails(false)} />
      )}
    </>
  );
};

export default Tile;
