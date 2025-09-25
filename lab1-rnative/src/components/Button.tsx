import { Button as MUIButton } from "@mui/material";
import type { ReactNode } from "react";

interface MinecraftButtonProps {
  onClick?: () => void;
  title?: string;
  type?: "primary" | "secondary" | "outline" | "icon-only";
  disabled?: boolean;
  icon?: ReactNode;
  width?: string;
  color?: "red" | "blue" | "green" | "yellow";
}

const colorMap: Record<string, string> = {
  red: "#e74c3c",
  blue: "#3498db",
  green: "#2ecc71",
  yellow: "#f1c40f",
};

export default function MinecraftButton({
  onClick,
  title,
  type = "primary",
  disabled = false,
  icon,
  width,
  color,
}: MinecraftButtonProps) {
  const styles = {
    fontFamily: '"Press Start 2P", monospace',
    textTransform: "none" as const,
    borderRadius: 0, // pătrățos
    fontSize: "0.75rem",
    px: 2,
    py: 1,
    width: width || "auto",
    ...(color
      ? {
          backgroundColor: colorMap[color],
          "&:hover": { backgroundColor: colorMap[color] },
        }
      : {}),
  };

  // Tipuri
  let variant: "contained" | "outlined" | "text" = "contained";
  if (type === "secondary") variant = "outlined";
  if (type === "outline") variant = "outlined";
  if (type === "icon-only") variant = "text";

  return (
    <MUIButton
      onClick={onClick}
      variant={variant}
      disabled={disabled}
      sx={styles}
      startIcon={icon}
    >
      {title}
    </MUIButton>
  );
}
