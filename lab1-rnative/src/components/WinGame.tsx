import trophy from "@assets/trophy.png";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
} from "@mui/material";

interface WinGameProps {
  onClick: () => void;
  open: boolean;
}

const WinGame = ({ onClick, open }: WinGameProps) => {
  return (
    <Dialog open={open} onClose={onClick} maxWidth="sm" fullWidth>
      <Box
        component="img"
        src={trophy}
        alt="Win Game"
        sx={{ width: 128, height: "auto" }}
      />

      <DialogTitle
        sx={{ textAlign: "center", fontWeight: "bold", color: "warning.main" }}
      >
        Felicitari! <br /> You are the ultimate minecrafter!
      </DialogTitle>

      <DialogContent>
        <Typography
          variant="body1"
          align="center"
          sx={{ mt: 1, color: "text.secondary" }}
        >
          All recipes discovered. All mysteries unraveled. Now, brew a potion of
          endless caffeine… or unlock a portal to adventure beyond reality.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center" }}>
        <Button
          variant="contained"
          color="warning"
          onClick={onClick}
          sx={{ fontWeight: "bold", borderRadius: 3 }}
        >
          Play again
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WinGame;
