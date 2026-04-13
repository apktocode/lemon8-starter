import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";

const LEMON_YELLOW = "#FFE135";
const LEMON_GREEN = "#8BC34A";

export default function LoginScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [tosOpen, setTosOpen] = useState(false);
  const [ppOpen, setPpOpen] = useState(false);

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#0D0D0D",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        px: 3,
        py: 5,
      }}
    >
      {/* Branding */}
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mt: 4 }}>
        <Box
          sx={{
            width: 90,
            height: 90,
            borderRadius: "28px",
            background: "linear-gradient(135deg, #FFE135 0%, #8BC34A 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
            boxShadow: "0 8px 32px rgba(255, 225, 53, 0.35)",
          }}
        >
          <Typography sx={{ fontSize: 44, lineHeight: 1 }}>🍋</Typography>
        </Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: "#fff",
            letterSpacing: -0.5,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          Lemon8
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: "rgba(255,255,255,0.55)",
            mt: 0.5,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          Fresh discoveries every day
        </Typography>
      </Box>

      {/* Login Options */}
      <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 1.5 }}>
        {/* Continue with Google */}
        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate("HomeScreen")}
          sx={{
            bgcolor: "#fff",
            color: "#1a1a1a",
            borderRadius: 3,
            py: 1.5,
            fontWeight: 600,
            fontSize: 15,
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            boxShadow: "none",
            "&:hover": { bgcolor: "#f0f0f0", boxShadow: "none" },
            display: "flex",
            gap: 1.5,
          }}
          startIcon={
            <Box
              component="span"
              sx={{
                width: 22,
                height: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              G
            </Box>
          }
        >
          Continue with Google
        </Button>

        {/* Continue with Apple */}
        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate("HomeScreen")}
          sx={{
            bgcolor: "#1a1a1a",
            color: "#fff",
            borderRadius: 3,
            py: 1.5,
            fontWeight: 600,
            fontSize: 15,
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "none",
            "&:hover": { bgcolor: "#2a2a2a", boxShadow: "none" },
          }}
          startIcon={
            <Box component="span" sx={{ fontSize: 20, lineHeight: 1 }}>
              
            </Box>
          }
        >
          Continue with Apple
        </Button>

        {/* Divider */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, my: 0.5 }}>
          <Divider sx={{ flex: 1, borderColor: "rgba(255,255,255,0.15)" }} />
          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.4)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
          >
            or
          </Typography>
          <Divider sx={{ flex: 1, borderColor: "rgba(255,255,255,0.15)" }} />
        </Box>

        {/* Log in with phone / email */}
        <Button
          variant="outlined"
          fullWidth
          onClick={() => navigate("HomeScreen")}
          sx={{
            borderColor: "rgba(255,255,255,0.25)",
            color: "#fff",
            borderRadius: 3,
            py: 1.5,
            fontWeight: 600,
            fontSize: 15,
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            "&:hover": { borderColor: "rgba(255,255,255,0.5)", bgcolor: "rgba(255,255,255,0.05)" },
          }}
        >
          Log in with phone / email
        </Button>

        {/* Continue with TikTok */}
        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate("HomeScreen")}
          sx={{
            bgcolor: "#010101",
            color: "#fff",
            borderRadius: 3,
            py: 1.5,
            fontWeight: 600,
            fontSize: 15,
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1a1a1a", boxShadow: "none" },
          }}
          startIcon={
            <Box component="span" sx={{ fontSize: 18, lineHeight: 1 }}>
              ♪
            </Box>
          }
        >
          Continue with TikTok
        </Button>
      </Box>

      {/* Legal Text */}
      <Box sx={{ pb: 2 }}>
        <Typography
          variant="caption"
          sx={{
            color: "rgba(255,255,255,0.35)",
            textAlign: "center",
            display: "block",
            lineHeight: 1.6,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          By tapping Get started, you agree to the{" "}
          <Box
            component="span"
            onClick={() => setTosOpen(true)}
            sx={{ color: LEMON_YELLOW, cursor: "pointer", textDecoration: "underline" }}
          >
            Terms of Service
          </Box>{" "}
          and acknowledge that you have read the{" "}
          <Box
            component="span"
            onClick={() => setPpOpen(true)}
            sx={{ color: LEMON_YELLOW, cursor: "pointer", textDecoration: "underline" }}
          >
            Privacy Policy
          </Box>{" "}
          on how we collect and use your data.
        </Typography>
      </Box>

      {/* Terms of Service Dialog */}
      <Dialog
        open={tosOpen}
        onClose={() => setTosOpen(false)}
        PaperProps={{ sx: { bgcolor: "#1a1a1a", borderRadius: 3, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#fff", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          Terms of Service
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: "rgba(255,255,255,0.7)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Welcome to Lemon8. By using our services, you agree to these terms. Please read them carefully. Lemon8 provides
            a platform for discovering and sharing lifestyle content. You must be 13 years or older to use this service.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTosOpen(false)} sx={{ color: LEMON_YELLOW, textTransform: "none" }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Privacy Policy Dialog */}
      <Dialog
        open={ppOpen}
        onClose={() => setPpOpen(false)}
        PaperProps={{ sx: { bgcolor: "#1a1a1a", borderRadius: 3, mx: 2 } }}
      >
        <DialogTitle sx={{ color: "#fff", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          Privacy Policy
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: "rgba(255,255,255,0.7)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Lemon8 collects information you provide directly to us, such as when you create an account or use our services.
            We use this information to provide, maintain, and improve our services, and to personalize your experience.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPpOpen(false)} sx={{ color: LEMON_YELLOW, textTransform: "none" }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}