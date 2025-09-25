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
          toate retetele sunt descoperite Felicitari Molodets
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center" }}>
        <Button
          variant="contained"
          color="warning"
          onClick={onClick}
          sx={{ fontWeight: "bold", borderRadius: 3 }}
        >
          Din nou
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WinGame;
