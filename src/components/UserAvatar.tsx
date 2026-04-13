import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface UserAvatarProps {
  src: string;
  name?: string;
  size?: number;
  showName?: boolean;
  onClick?: () => void;
}

export function UserAvatar({ src, name, size = 40, showName = false, onClick }: UserAvatarProps) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5, cursor: onClick ? "pointer" : "default" }} onClick={onClick}>
      <Avatar src={src} sx={{ width: size, height: size }} />
      {showName && name && <Typography variant="caption" color="text.secondary">{name}</Typography>}
    </Box>
  );
}