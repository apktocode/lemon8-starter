import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import ChatIcon from "@mui/icons-material/Chat";
import PeopleIcon from "@mui/icons-material/People";
import PublicIcon from "@mui/icons-material/Public";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

type PermissionOption = "everyone" | "following";

export default function MessagingPermissionsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [dmPermission, setDmPermission] = useState<PermissionOption>("following");
  const [requestPermission, setRequestPermission] = useState<PermissionOption>("everyone");

  const RadioOption = ({
    value,
    selected,
    onSelect,
    icon,
    title,
    description,
  }: {
    value: PermissionOption;
    selected: PermissionOption;
    onSelect: (v: PermissionOption) => void;
    icon: React.ReactNode;
    title: string;
    description: string;
  }) => (
    <Box
      onClick={() => onSelect(value)}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 1.5,
        borderRadius: 2,
        bgcolor: selected === value ? alpha("#ff4b8b", 0.1) : alpha("#fff", 0.04),
        border: "1.5px solid",
        borderColor: selected === value ? "#ff4b8b" : alpha("#fff", 0.1),
        cursor: "pointer",
        transition: "all 0.2s",
        mb: 1.5,
      }}
    >
      <Box sx={{ color: selected === value ? "#ff4b8b" : "#888", flexShrink: 0 }}>{icon}</Box>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: 14, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          {title}
        </Typography>
        <Typography sx={{ color: "#888", fontSize: 12, mt: 0.25, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          {description}
        </Typography>
      </Box>
      {selected === value ? (
        <CheckCircleIcon sx={{ color: "#ff4b8b", fontSize: 22, flexShrink: 0 }} />
      ) : (
        <RadioButtonUncheckedIcon sx={{ color: "#555", fontSize: 22, flexShrink: 0 }} />
      )}
    </Box>
  );

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#0f0f0f" }}>
      {/* Top App Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 1.5,
          pb: 1,
          justifyContent: "flex-end",
        }}
      >
        <IconButton onClick={() => navigate("NotificationsScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", px: 3 }}>
        {/* Illustration / Header */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 4, pt: 2 }}>
          <Box
            sx={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              bgcolor: alpha("#ff4b8b", 0.15),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <ChatIcon sx={{ color: "#ff4b8b", fontSize: 44 }} />
          </Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#fff",
              textAlign: "center",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              mb: 1,
            }}
          >
            Set up your messages
          </Typography>
          <Typography
            sx={{
              color: "#888",
              fontSize: 14,
              textAlign: "center",
              maxWidth: 280,
              lineHeight: 1.6,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            }}
          >
            Control who can send you direct messages on Lemon8. You can change this anytime in settings.
          </Typography>
        </Box>

        {/* Section 1: Who can DM */}
        <Box sx={{ mb: 3 }}>
          <Typography
            sx={{
              color: "#ccc",
              fontWeight: 700,
              fontSize: 15,
              mb: 1.5,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            }}
          >
            Who can send you direct messages
          </Typography>
          <RadioOption
            value="everyone"
            selected={dmPermission}
            onSelect={setDmPermission}
            icon={<PublicIcon />}
            title="Everyone"
            description="Anyone on Lemon8 can send you a message"
          />
          <RadioOption
            value="following"
            selected={dmPermission}
            onSelect={setDmPermission}
            icon={<PeopleIcon />}
            title="People you follow"
            description="Only accounts you follow can message you directly"
          />
        </Box>

        <Divider sx={{ borderColor: alpha("#fff", 0.08), mb: 3 }} />

        {/* Section 2: Message Requests */}
        <Box sx={{ mb: 3 }}>
          <Typography
            sx={{
              color: "#ccc",
              fontWeight: 700,
              fontSize: 15,
              mb: 0.5,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            }}
          >
            Who can send you message requests
          </Typography>
          <Typography sx={{ color: "#666", fontSize: 12, mb: 1.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Messages from people not covered by your setting above will appear in Message Requests
          </Typography>
          <RadioOption
            value="everyone"
            selected={requestPermission}
            onSelect={setRequestPermission}
            icon={<PublicIcon />}
            title="Everyone"
            description="Receive message requests from any user"
          />
          <RadioOption
            value="following"
            selected={requestPermission}
            onSelect={setRequestPermission}
            icon={<PeopleIcon />}
            title="Accounts you follow"
            description="Only followed accounts can send requests"
          />
        </Box>

        {/* Explanatory note */}
        <Box
          sx={{
            p: 1.5,
            bgcolor: alpha("#fff", 0.04),
            borderRadius: 2,
            mb: 3,
          }}
        >
          <Typography sx={{ color: "#777", fontSize: 12, lineHeight: 1.6, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Messages from people you don't follow and who aren't covered by your permissions will be filtered as message requests. You can review and accept or decline them anytime.
          </Typography>
        </Box>
      </Box>

      {/* Continue Button */}
      <Box sx={{ px: 3, pb: 3, pt: 1 }}>
        <Button
          fullWidth
          variant="contained"
          onClick={() => navigate("NotificationsScreen")}
          sx={{
            bgcolor: "#ff4b8b",
            color: "#fff",
            fontWeight: 700,
            fontSize: 16,
            textTransform: "none",
            borderRadius: 3,
            py: 1.5,
            "&:hover": { bgcolor: "#e0336e" },
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          Continue
        </Button>
      </Box>
    </Box>
  );
}