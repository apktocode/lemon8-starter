import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useState } from "react";

interface LikeButtonProps {
  count: number;
  liked?: boolean;
}

export function LikeButton({ count, liked = false }: LikeButtonProps) {
  const [isLiked, setIsLiked] = useState(liked);
  const [likeCount, setLikeCount] = useState(count);

  const handleToggle = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <IconButton onClick={handleToggle} sx={{ p: 0.5 }}>
        {isLiked ? <FavoriteIcon sx={{ color: "#ff4d6d", fontSize: 22 }} /> : <FavoriteBorderIcon sx={{ fontSize: 22 }} />}
      </IconButton>
      <Typography variant="caption" color="text.secondary">{likeCount}</Typography>
    </Box>
  );
}