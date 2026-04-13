import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";

interface NotificationItemProps {
  avatar: string;
  text: string;
  time: string;
  type: "post" | "user" | "like" | "follow";
  onTap?: () => void;
}

export function NotificationItem({ avatar, text, time, type, onTap }: NotificationItemProps) {
  return (
    <Box onClick={onTap} sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1.5, cursor: "pointer", "&:hover": { bgcolor: "rgba(255,255,255,0.04)" } }}>
      <Avatar src={avatar} sx={{ width: 44, height: 44 }} />
      <Box sx={{ flex: 1 }}>
        <Typography variant="body2">{text}</Typography>
        <Typography variant="caption" color="text.secondary">{time}</Typography>
      </Box>
    </Box>
  );
}