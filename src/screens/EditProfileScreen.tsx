import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import CheckIcon from "@mui/icons-material/Check";
import PaletteIcon from "@mui/icons-material/Palette";
import LinkIcon from "@mui/icons-material/Link";
import PersonIcon from "@mui/icons-material/Person";

export default function EditProfileScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [name, setName] = useState("Zoey Chen");
  const [bio, setBio] = useState("lifestyle | wellness | food enthusiast 🍋\nLos Angeles, CA");
  const [pronoun, setPronoun] = useState("She");
  const [link, setLink] = useState("");

  const [avatarPanelOpen, setAvatarPanelOpen] = useState(false);
  const [namePanelOpen, setNamePanelOpen] = useState(false);
  const [bioPanelOpen, setBioPanelOpen] = useState(false);
  const [otherPanelOpen, setOtherPanelOpen] = useState(false);

  const [editName, setEditName] = useState(name);
  const [editBio, setEditBio] = useState(bio);
  const [editPronoun, setEditPronoun] = useState(pronoun);
  const [editLink, setEditLink] = useState(link);

  const handleSaveAll = () => {
    navigate("ProfileScreen");
  };

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100dvh" }}>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Toolbar sx={{ minHeight: 56, px: 1 }}>
          <IconButton onClick={() => navigate("ProfileScreen")} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flex: 1, fontWeight: 700, fontSize: "1rem", color: "text.primary", ml: 0.5 }}>
            Edit Profile
          </Typography>
          <IconButton onClick={handleSaveAll} sx={{ color: "#FFD600", minWidth: 44, minHeight: 44 }}>
            <CheckIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ pb: 4 }}>
        {/* Avatar Section */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 3 }}>
          <Box sx={{ position: "relative" }}>
            <Avatar
              src="https://picsum.photos/seed/zoey/200/200"
              sx={{ width: 96, height: 96, border: "2px solid rgba(255,214,0,0.3)" }}
            />
            <Box
              onClick={() => setAvatarPanelOpen(true)}
              sx={{
                position: "absolute",
                bottom: 0,
                right: 0,
                bgcolor: "#FFD600",
                borderRadius: "50%",
                width: 30,
                height: 30,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <CameraAltIcon sx={{ fontSize: 16, color: "#000" }} />
            </Box>
          </Box>
          <Typography
            variant="body2"
            onClick={() => setAvatarPanelOpen(true)}
            sx={{ color: "#FFD600", mt: 1, cursor: "pointer", fontSize: "0.85rem" }}
          >
            Change photo
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        {/* Name Row */}
        <Box
          onClick={() => { setEditName(name); setNamePanelOpen(true); }}
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 2,
            cursor: "pointer",
            minHeight: 60,
            "&:active": { bgcolor: "rgba(255,255,255,0.04)" },
          }}
        >
          <PersonIcon sx={{ color: "text.secondary", mr: 2 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>Name</Typography>
            <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 500 }}>{name}</Typography>
          </Box>
          <ChevronRightIcon sx={{ color: "text.secondary" }} />
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.05)", ml: 7 }} />

        {/* Bio Row */}
        <Box
          onClick={() => { setEditBio(bio); setBioPanelOpen(true); }}
          sx={{
            display: "flex",
            alignItems: "flex-start",
            px: 2,
            py: 2,
            cursor: "pointer",
            minHeight: 60,
            "&:active": { bgcolor: "rgba(255,255,255,0.04)" },
          }}
        >
          <Box sx={{ width: 24, mr: 2, mt: 0.3, display: "flex", justifyContent: "center" }}>
            <Typography sx={{ color: "text.secondary", fontSize: "1.1rem" }}>✍️</Typography>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>Bio</Typography>
            <Typography
              variant="body2"
              sx={{ color: bio ? "text.primary" : "text.secondary", whiteSpace: "pre-line", fontSize: "0.85rem" }}
            >
              {bio || "Tell people about yourself"}
            </Typography>
          </Box>
          <ChevronRightIcon sx={{ color: "text.secondary" }} />
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.05)", ml: 7 }} />

        {/* Pronoun Row */}
        <Box
          onClick={() => { setEditPronoun(pronoun); setEditLink(link); setOtherPanelOpen(true); }}
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 2,
            cursor: "pointer",
            minHeight: 60,
            "&:active": { bgcolor: "rgba(255,255,255,0.04)" },
          }}
        >
          <Box sx={{ width: 24, mr: 2, display: "flex", justifyContent: "center" }}>
            <Typography sx={{ color: "text.secondary", fontSize: "1.1rem" }}>👤</Typography>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>Pronouns & Links</Typography>
            <Typography variant="body2" sx={{ color: pronoun ? "text.primary" : "text.secondary" }}>
              {pronoun || "Add pronouns"}
            </Typography>
          </Box>
          <ChevronRightIcon sx={{ color: "text.secondary" }} />
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.05)", ml: 7 }} />

        {/* Profile Theme Row */}
        <Box
          onClick={() => navigate("ProfileScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 2,
            cursor: "pointer",
            minHeight: 60,
            "&:active": { bgcolor: "rgba(255,255,255,0.04)" },
          }}
        >
          <PaletteIcon sx={{ color: "text.secondary", mr: 2 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>Profile Theme</Typography>
            <Typography variant="body2" sx={{ color: "text.primary" }}>Customize your profile</Typography>
          </Box>
          <ChevronRightIcon sx={{ color: "text.secondary" }} />
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        {/* Lemon8 Link Section */}
        <Box sx={{ px: 2, py: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
            <LinkIcon sx={{ color: "text.secondary" }} />
            <Typography variant="body2" sx={{ color: "text.primary", fontWeight: 600 }}>Lemon8 on TikTok</Typography>
          </Box>
          <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1.5 }}>
            Your Lemon8 link is now shown on your TikTok profile
          </Typography>
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate("ProfileScreen")}
            sx={{
              borderColor: "rgba(255,255,255,0.25)",
              color: "text.primary",
              textTransform: "none",
              borderRadius: 2,
              fontSize: "0.8rem",
            }}
          >
            Manage TikTok Link
          </Button>
        </Box>
      </Box>

      {/* Avatar Panel Dialog */}
      <Dialog
        open={avatarPanelOpen}
        onClose={() => setAvatarPanelOpen(false)}
        PaperProps={{
          sx: { bgcolor: "background.paper", borderRadius: "16px 16px 0 0", position: "fixed", bottom: 0, left: 0, right: 0, m: 0, width: "100%" },
        }}
      >
        <Box sx={{ pt: 1.5, pb: 0.5 }}>
          <Box sx={{ width: 36, height: 4, bgcolor: "rgba(255,255,255,0.2)", borderRadius: 2, mx: "auto", mb: 2 }} />
          <Typography variant="subtitle1" sx={{ textAlign: "center", fontWeight: 700, color: "text.primary", pb: 1 }}>
            Change Profile Photo
          </Typography>
        </Box>
        {[
          { label: "Take photo", action: () => { setAvatarPanelOpen(false); } },
          { label: "Choose from library", action: () => { setAvatarPanelOpen(false); } },
          { label: "View profile photo", action: () => { setAvatarPanelOpen(false); } },
        ].map((opt, i) => (
          <Box key={i}>
            <Box
              onClick={opt.action}
              sx={{
                px: 3,
                py: 2,
                cursor: "pointer",
                minHeight: 52,
                display: "flex",
                alignItems: "center",
                "&:active": { bgcolor: "rgba(255,255,255,0.06)" },
              }}
            >
              <Typography variant="body1" sx={{ color: "text.primary" }}>{opt.label}</Typography>
            </Box>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />
          </Box>
        ))}
        <Box
          onClick={() => setAvatarPanelOpen(false)}
          sx={{ px: 3, py: 2, cursor: "pointer", minHeight: 52, display: "flex", alignItems: "center", "&:active": { bgcolor: "rgba(255,255,255,0.06)" } }}
        >
          <Typography variant="body1" sx={{ color: "text.secondary" }}>Cancel</Typography>
        </Box>
        <Box sx={{ height: 16 }} />
      </Dialog>

      {/* Name Panel Dialog */}
      <Dialog
        open={namePanelOpen}
        fullScreen
        PaperProps={{ sx: { bgcolor: "background.default" } }}
      >
        <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <Toolbar sx={{ minHeight: 56, px: 1 }}>
            <IconButton onClick={() => setNamePanelOpen(false)} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flex: 1, fontWeight: 700, fontSize: "1rem", color: "text.primary", ml: 0.5 }}>
              Edit Name
            </Typography>
            <Button
              onClick={() => { setName(editName); setNamePanelOpen(false); }}
              sx={{ color: "#FFD600", fontWeight: 700, textTransform: "none" }}
            >
              Done
            </Button>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            label="Name"
            inputProps={{ maxLength: 30 }}
            helperText={`${editName.length}/30 — You can change it from My Page anytime`}
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": { color: "text.primary" },
              "& .MuiInputLabel-root": { color: "text.secondary" },
              "& .MuiFormHelperText-root": { color: "text.secondary" },
            }}
          />
        </Box>
      </Dialog>

      {/* Bio Panel Dialog */}
      <Dialog
        open={bioPanelOpen}
        fullScreen
        PaperProps={{ sx: { bgcolor: "background.default" } }}
      >
        <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <Toolbar sx={{ minHeight: 56, px: 1 }}>
            <IconButton onClick={() => setBioPanelOpen(false)} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flex: 1, fontWeight: 700, fontSize: "1rem", color: "text.primary", ml: 0.5 }}>
              Edit Bio
            </Typography>
            <Button
              onClick={() => { setBio(editBio); setBioPanelOpen(false); }}
              sx={{ color: "#FFD600", fontWeight: 700, textTransform: "none" }}
            >
              Done
            </Button>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            multiline
            rows={6}
            value={editBio}
            onChange={(e) => setEditBio(e.target.value)}
            label="Bio"
            placeholder="Tell people about yourself..."
            inputProps={{ maxLength: 150 }}
            helperText={`${editBio.length}/150`}
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": { color: "text.primary" },
              "& .MuiInputLabel-root": { color: "text.secondary" },
              "& .MuiFormHelperText-root": { color: "text.secondary" },
            }}
          />
        </Box>
      </Dialog>

      {/* Other Panel Dialog */}
      <Dialog
        open={otherPanelOpen}
        fullScreen
        PaperProps={{ sx: { bgcolor: "background.default" } }}
      >
        <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <Toolbar sx={{ minHeight: 56, px: 1 }}>
            <IconButton onClick={() => setOtherPanelOpen(false)} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flex: 1, fontWeight: 700, fontSize: "1rem", color: "text.primary", ml: 0.5 }}>
              Additional Info
            </Typography>
            <Button
              onClick={() => { setPronoun(editPronoun); setLink(editLink); setOtherPanelOpen(false); }}
              sx={{ color: "#FFD600", fontWeight: 700, textTransform: "none" }}
            >
              Done
            </Button>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: 2 }}>
          {/* Pronouns */}
          <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1.5, fontSize: "0.8rem" }}>
            Select your pronoun (Hidden from everyone)
          </Typography>
          <Box sx={{ display: "flex", gap: 1, mb: 0.5 }}>
            {["He", "She", "They"].map((p) => (
              <Chip
                key={p}
                label={p}
                onClick={() => setEditPronoun(editPronoun === p ? "" : p)}
                sx={{
                  minHeight: 36,
                  borderRadius: 5,
                  bgcolor: editPronoun === p ? "#FFD600" : "rgba(255,255,255,0.1)",
                  color: editPronoun === p ? "#000" : "text.primary",
                  fontWeight: editPronoun === p ? 700 : 400,
                  cursor: "pointer",
                }}
              />
            ))}
          </Box>
          <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 3, fontSize: "0.75rem" }}>
            (Hidden from everyone)
          </Typography>

          {/* Link */}
          <TextField
            fullWidth
            value={editLink}
            onChange={(e) => setEditLink(e.target.value)}
            label="Link"
            placeholder="Example: https://lemon8-app.com"
            helperText="Only Lemon8 links of posts, profile pages and more are supported."
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": { color: "text.primary" },
              "& .MuiInputLabel-root": { color: "text.secondary" },
              "& .MuiFormHelperText-root": { color: "text.secondary" },
            }}
          />
        </Box>
      </Dialog>
    </Box>
  );
}