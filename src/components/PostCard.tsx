import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";

interface PostCardProps {
  id: string;
  image: string;
  title: string;
  author: string;
  authorAvatar: string;
  likes: number;
  navigate: (screen: string) => void;
}

export function PostCard({ id, image, title, author, authorAvatar, likes, navigate }: PostCardProps) {
  return (
    <Card
      onClick={() => navigate("PostDetailScreen")}
      sx={{ cursor: "pointer", borderRadius: 2, overflow: "hidden", bgcolor: "surface.main" }}
    >
      <CardMedia component="img" image={image} alt={title} sx={{ height: 200, objectFit: "cover" }} />
      <CardContent sx={{ p: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, lineHeight: 1.3 }}>{title}</Typography>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Avatar src={authorAvatar} sx={{ width: 20, height: 20 }} />
            <Typography variant="caption" color="text.secondary">{author}</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
            <FavoriteIcon sx={{ fontSize: 14, color: "text.secondary" }} />
            <Typography variant="caption" color="text.secondary">{likes}</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}