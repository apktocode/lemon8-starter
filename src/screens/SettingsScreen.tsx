import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import Switch from "@mui/material/Switch";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import LockIcon from "@mui/icons-material/Lock";
import NotificationsIcon from "@mui/icons-material/Notifications";
import VisibilityIcon from "@mui/icons-material/Visibility";
import SecurityIcon from "@mui/icons-material/Security";
import HelpIcon from "@mui/icons-material/Help";
import LogoutIcon from "@mui/icons-material/Logout";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import LinkIcon from "@mui/icons-material/Link";
import BoltIcon from "@mui/icons-material/Bolt";

const SETTINGS_SECTIONS = [
  {
    title: "Account",
    items: [
      { icon: <LockIcon />, label: "Account privacy", screen: "ProfileScreen" },
      { icon: <SecurityIcon />, label: "Security", screen: "ProfileScreen" },
      { icon: <SupervisedUserCircleIcon />, label: "Supervision", screen: "ProfileScreen" },
      { icon: <LinkIcon />, label: "Manage app permissions", screen: "ProfileScreen" },
    ],
  },
  {
    title: "Content & Activity",
    items: [
      { icon: <VisibilityIcon />, label: "Mute content", screen: "ProfileScreen" },
      { icon: <BoltIcon />, label: "Lemon8 Boost", screen: "ProfileScreen" },
    ],
  },
  {
    title: "Notifications",
    items: [
      { icon: <NotificationsIcon />, label: "Push notifications", screen: "NotificationsScreen" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: <HelpIcon />, label: "Help & Support", screen: "HomeScreen" },
    ],
  },
];

export default function SettingsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(true);

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100dvh" }}>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Toolbar sx={{ minHeight: 56, px: 1 }}>
          <IconButton onClick={() => navigate("ProfileScreen")} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flex: 1, fontWeight: 700, fontSize: "1rem", color: "text.primary", ml: 0.5 }}>
            Settings & Privacy
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ pb: 4 }}>
        {/* Profile Preview */}
        <Box
          onClick={() => navigate("ProfileScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: 2,
            py: 2,
            cursor: "pointer",
            "&:active": { bgcolor: "rgba(255,255,255,0.04)" },
          }}
        >
          <Avatar src="https://picsum.photos/seed/zoey/200/200" sx={{ width: 56, height: 56 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "text.primary" }}>Zoey Chen</Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>@zoeylemonlife</Typography>
          </Box>
          <ChevronRightIcon sx={{ color: "text.secondary" }} />
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        {SETTINGS_SECTIONS.map((section) => (
          <Box key={section.title}>
            <Typography
              variant="caption"
              sx={{ px: 2, pt: 2, pb: 0.5, display: "block", color: "text.secondary", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em" }}
            >
              {section.title}
            </Typography>
            <List disablePadding>
              {section.items.map((item, idx) => (
                <Box key={idx}>
                  <ListItem
                    onClick={() => navigate(item.screen)}
                    sx={{
                      px: 2,
                      py: 1.5,
                      cursor: "pointer",
                      minHeight: 56,
                      "&:active": { bgcolor: "rgba(255,255,255,0.04)" },
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
                      <Box sx={{ color: "text.secondary" }}>{item.icon}</Box>
                      <Typography variant="body2" sx={{ color: "text.primary", flex: 1, fontSize: "0.9rem" }}>
                        {item.label}
                      </Typography>
                      {item.label === "Push notifications" ? (
                        <Switch
                          checked={pushEnabled}
                          onChange={(e) => setPushEnabled(e.target.checked)}
                          onClick={(e) => e.stopPropagation()}
                          size="small"
                          sx={{ "& .MuiSwitch-thumb": { bgcolor: pushEnabled ? "#FFD600" : undefined } }}
                        />
                      ) : (
                        <ChevronRightIcon sx={{ color: "text.secondary", fontSize: 20 }} />
                      )}
                    </Box>
                  </ListItem>
                  {idx < section.items.length - 1 && (
                    <Divider sx={{ borderColor: "rgba(255,255,255,0.05)", ml: 7 }} />
                  )}
                </Box>
              ))}
            </List>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mt: 1 }} />
          </Box>
        ))}

        {/* Sign Out */}
        <ListItem
          onClick={() => setLogoutOpen(true)}
          sx={{
            px: 2,
            py: 1.5,
            cursor: "pointer",
            mt: 1,
            "&:active": { bgcolor: "rgba(255,255,255,0.04)" },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <LogoutIcon sx={{ color: "#ff6b6b" }} />
            <Typography variant="body2" sx={{ color: "#ff6b6b", fontSize: "0.9rem", fontWeight: 600 }}>
              Sign out
            </Typography>
          </Box>
        </ListItem>
      </Box>

      {/* Sign Out Dialog */}
      <Dialog open={logoutOpen} onClose={() => setLogoutOpen(false)} PaperProps={{ sx: { bgcolor: "background.paper", borderRadius: 3, mx: 2 } }}>
        <DialogTitle sx={{ color: "text.primary", fontWeight: 700 }}>Sign out?</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: "text.secondary" }}>
            Are you sure you want to sign out of your account?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 2 }}>
          <Button onClick={() => setLogoutOpen(false)} sx={{ color: "text.secondary", textTransform: "none" }}>
            Cancel
          </Button>
          <Button
            onClick={() => { setLogoutOpen(false); navigate("LoginScreen"); }}
            sx={{ color: "#ff6b6b", textTransform: "none", fontWeight: 700 }}
          >
            Sign out
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}