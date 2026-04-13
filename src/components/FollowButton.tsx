import Button from "@mui/material/Button";
import { useState } from "react";

interface FollowButtonProps {
  initialFollowing?: boolean;
  size?: "small" | "medium";
}

export function FollowButton({ initialFollowing = false, size = "small" }: FollowButtonProps) {
  const [following, setFollowing] = useState(initialFollowing);

  return (
    <Button
      variant={following ? "outlined" : "contained"}
      size={size}
      onClick={() => setFollowing(!following)}
      sx={{
        borderRadius: 5,
        textTransform: "none",
        fontWeight: 600,
        minWidth: 80,
        bgcolor: following ? "transparent" : "#FFD700",
        color: following ? "text.primary" : "#000",
        borderColor: following ? "divider" : "transparent",
        "&:hover": { bgcolor: following ? "rgba(255,255,255,0.05)" : "#FFC300" }
      }}
    >
      {following ? "Following" : "Follow"}
    </Button>
  );
}