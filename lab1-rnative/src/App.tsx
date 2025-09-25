import "./App.css";
import RecipeList from "@components/RecipeList";
import Resources from "@components/Resources";
import Garbage from "@components/Garbage";
import Inventory from "@components/Inventory";
import CraftArea from "@components/CraftArea";
import DiscoveredRecipes from "@components/DiscoveredRecipes";
import { Box } from "@mui/material";
import WinGame from "./components/WinGame";
import { useResetGame } from "./hooks/useResetGame";

function App() {
  const reset = useResetGame();
  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        bgcolor: "#6aa84f",
        display: "grid",
        gridTemplateColumns: "300px 1fr 200px",
        gap: "100px",
        p: "12px",
        boxSizing: "border-box",
      }}
    >
      {/* Left Column - Recipe List + Resources */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          height: "100%", // containerul ia toată înălțimea
        }}
      >
        {/* Recipe List (top) */}
        <Box
          sx={{
            bgcolor: "#c4a484",
            border: "3px solid #5b3924",
            borderRadius: "8px",

            maxHeight: "50%", // nu mai mult de jumate de container
            overflow: "auto", // scroll doar dacă conținutul depășește
            boxShadow: "inset 2px 2px #e6d3b1, 4px 4px #2c1a0c",
          }}
        >
          <RecipeList />
        </Box>

        {/* Garbage */}
        <Box
          sx={{
            bgcolor: "#c9302c",
            border: "3px solid #7a1f1f",
            borderRadius: "8px",
            p: 2,
            boxShadow: "inset 2px 2px #e85d5a, 4px 4px #2c1a0c",
            maxHeight: "50vh",
          }}
        >
          <Garbage />
        </Box>
      </Box>

      {/* Center */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          bgcolor: "#8b7d6b",
          borderRadius: "12px",
          px: 3,
          boxShadow: "inset 2px 2px #a89284, 6px 6px #2c1a0c",
          maxHeight: "90vh",
        }}
      >
        {/* Craft area */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CraftArea />
        </Box>

        {/* Inventory */}
        <Box>
          <Inventory />
        </Box>
      </Box>

      {/* resources */}
      <Box
        sx={{
          bgcolor: "#c4a484",
          border: "3px solid #5b3924",
          borderRadius: "8px",
          p: 2,
          boxShadow: "inset 2px 2px #e6d3b1, 4px 4px #2c1a0c",
        }}
      >
        <Resources />
      </Box>

      <DiscoveredRecipes />
    </Box>
  );
}

export default App;
