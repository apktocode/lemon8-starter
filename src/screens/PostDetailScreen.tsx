import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Chip from "@mui/material/Chip";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShareIcon from "@mui/icons-material/Share";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { UserAvatar } from "../components/UserAvatar";
import { FollowButton } from "../components/FollowButton";
import { LikeButton } from "../components/LikeButton";

const POST_DATA = {
  id: "post_001",
  images: [
    "https://picsum.photos/400/500?random=10",
    "https://picsum.photos/400/500?random=11",
    "https://picsum.photos/400/500?random=12",
    "https://picsum.photos/400/500?random=13",
  ],
  title: "My Autumn Morning Routine in Kyoto 🍂",
  body: "Woke up at 6am to catch the golden hour at Arashiyama Bamboo Grove before the crowds arrived. The light filtering through the bamboo was absolutely magical. After a quick matcha at a local cafe, I explored the hidden temple paths — most tourists never find them!\n\nTip: wear comfortable shoes and bring a lightweight layer — mornings get chilly even in October.",
  author: {
    username: "sakura_travels",
    displayName: "Sakura Yamamoto",
    avatar: "https://picsum.photos/80/80?random=101",
    followers: "128K",
  },
  location: "Arashiyama, Kyoto",
  date: "3 days ago",
  likes: 4821,
  comments: 312,
  saves: 1093,
  hashtags: ["kyoto", "autumn", "travel", "morningroutine", "japan", "lifestyle"],
};

const COMMENTS_DATA = [
  {
    id: "c1",
    username: "wanderlust_mia",
    avatar: "https://picsum.photos/40/40?random=201",
    text: "This is exactly the vibe I needed today! Adding Kyoto to my bucket list 🌿",
    time: "2h",
    likes: 142,
    replies: 3,
  },
  {
    id: "c2",
    username: "matcha.moments",
    avatar: "https://picsum.photos/40/40?random=202",
    text: "Which cafe did you go to?? The matcha looks incredible in the stories!",
    time: "3h",
    likes: 89,
    replies: 1,
  },
  {
    id: "c3",
    username: "travel_with_leo",
    avatar: "https://picsum.photos/40/40?random=203",
    text: "Hidden temple paths sound amazing. Do you have a map or more details? 🙏",
    time: "4h",
    likes: 56,
    replies: 0,
  },
  {
    id: "c4",
    username: "morningvibes_jess",
    avatar: "https://picsum.photos/40/40?random=204",
    text: "Those bamboo shots are stunning. What camera do you use?",
    time: "5h",
    likes: 34,
    replies: 2,
  },
  {
    id: "c5",
    username: "kyoto_local_guide",
    avatar: "https://picsum.photos/40/40?random=205",
    text: "Great tips! As a local I can confirm — early mornings are the best time. Most tourists don't even try 😄",
    time: "6h",
    likes: 201,
    replies: 7,
  },
];

export default function PostDetailScreen({ navigate }: { navigate: (s: string) => void }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(POST_DATA.likes);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentLikes, setCommentLikes] = useState<Record<string, boolean>>({});
  const [savesDialogOpen, setSavesDialogOpen] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleSave = () => {
    setSavesDialogOpen(true);
  };

  const handleCommentLike = (id: string) => {
    setCommentLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const boards = [
    { name: "Travel Inspo", count: 24, thumb: "https://picsum.photos/60/60?random=301" },
    { name: "Japan Trip 2025", count: 12, thumb: "https://picsum.photos/60/60?random=302" },
    { name: "Morning Routines", count: 8, thumb: "https://picsum.photos/60/60?random=303" },
    { name: "Aesthetic Photos", count: 31, thumb: "https://picsum.photos/60/60?random=304" },
  ];

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100dvh", pb: 10 }}>
      {/* Top App Bar */}
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          py: 0.5,
          bgcolor: "background.paper",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "text.secondary" }}>
          @{POST_DATA.author.username}
        </Typography>
        <Box sx={{ display: "flex" }}>
          <IconButton sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
            <ShareIcon />
          </IconButton>
          <IconButton sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
            <MoreHorizIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Image Carousel */}
      <Box sx={{ position: "relative", bgcolor: "#000" }}>
        <Box
          sx={{
            display: "flex",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            "&::-webkit-scrollbar": { display: "none" },
          }}
          onScroll={(e) => {
            const el = e.currentTarget;
            const idx = Math.round(el.scrollLeft / el.offsetWidth);
            setCurrentImage(idx);
          }}
        >
          {POST_DATA.images.map((img, i) => (
            <Box
              key={i}
              component="img"
              src={img}
              alt={"Image " + (i + 1)}
              sx={{
                minWidth: "100%",
                width: "100%",
                aspectRatio: "4/5",
                objectFit: "cover",
                scrollSnapAlign: "start",
                display: "block",
              }}
            />
          ))}
        </Box>
        {/* Page indicator dots */}
        <Box sx={{ display: "flex", justifyContent: "center", gap: 0.8, py: 1.5, position: "absolute", bottom: 0, left: 0, right: 0 }}>
          {POST_DATA.images.map((_, i) => (
            <Box
              key={i}
              sx={{
                width: i === currentImage ? 16 : 6,
                height: 6,
                borderRadius: 3,
                bgcolor: i === currentImage ? "#FFDC32" : "rgba(255,255,255,0.5)",
                transition: "all 0.2s",
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Author Row */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2, py: 1.5 }}>
        <UserAvatar src={POST_DATA.author.avatar} size={44} onClick={() => navigate("ProfileScreen")} />
        <Box sx={{ flex: 1 }} onClick={() => navigate("ProfileScreen")} style={{ cursor: "pointer" }}>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>{POST_DATA.author.displayName}</Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>{"@" + POST_DATA.author.username + " · " + POST_DATA.author.followers + " followers"}</Typography>
        </Box>
        <FollowButton />
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.07)" }} />

      {/* Post Content */}
      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, lineHeight: 1.3 }}>
          {POST_DATA.title}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1.5 }}>
          <LocationOnIcon sx={{ fontSize: 14, color: "text.secondary" }} />
          <Typography variant="caption" sx={{ color: "text.secondary" }}>{POST_DATA.location}</Typography>
          <Typography variant="caption" sx={{ color: "text.secondary", ml: 1 }}>{POST_DATA.date}</Typography>
        </Box>
        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, whiteSpace: "pre-line" }}>
          {POST_DATA.body}
        </Typography>
      </Box>

      {/* Hashtags */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, px: 2, py: 1.5 }}>
        {POST_DATA.hashtags.map((tag) => (
          <Chip
            key={tag}
            label={"#" + tag}
            size="small"
            onClick={() => navigate("SearchScreen")}
            sx={{
              bgcolor: "rgba(255,220,50,0.12)",
              color: "#FFDC32",
              fontWeight: 600,
              fontSize: "0.75rem",
              border: "1px solid rgba(255,220,50,0.25)",
              cursor: "pointer",
            }}
          />
        ))}
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.07)" }} />

      {/* Action Bar */}
      <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5 }}>
        <IconButton onClick={handleLike} sx={{ color: liked ? "#FF5C8A" : "text.primary", minWidth: 44, minHeight: 44 }}>
          {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
        <Typography variant="body2" sx={{ mr: 1.5, color: "text.secondary", minWidth: 32 }}>{likeCount.toLocaleString()}</Typography>

        <IconButton onClick={() => setCommentsOpen(true)} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
          <ChatBubbleOutlineIcon />
        </IconButton>
        <Typography variant="body2" sx={{ mr: 1.5, color: "text.secondary", minWidth: 32 }}>{POST_DATA.comments}</Typography>

        <Box sx={{ flex: 1 }} />

        <IconButton onClick={handleSave} sx={{ color: saved ? "#FFDC32" : "text.primary", minWidth: 44, minHeight: 44 }}>
          {saved ? <BookmarkBorderIcon /> : <BookmarkBorderIcon />}
        </IconButton>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>{POST_DATA.saves.toLocaleString()}</Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.07)" }} />

      {/* Top Comments Preview */}
      <Box sx={{ px: 2, pt: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Top Comments</Typography>
          <Typography
            variant="caption"
            sx={{ color: "#FFDC32", fontWeight: 600, cursor: "pointer" }}
            onClick={() => setCommentsOpen(true)}
          >
            View all {POST_DATA.comments}
          </Typography>
        </Box>
        {COMMENTS_DATA.slice(0, 3).map((comment) => (
          <Box key={comment.id} sx={{ display: "flex", gap: 1.5, mb: 1.5 }}>
            <UserAvatar src={comment.avatar} size={32} onClick={() => navigate("ProfileScreen")} />
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="caption" sx={{ fontWeight: 700 }}>{comment.username}</Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>{comment.time}</Typography>
              </Box>
              <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8rem", mt: 0.2 }}>{comment.text}</Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
                <IconButton
                  size="small"
                  onClick={() => handleCommentLike(comment.id)}
                  sx={{ color: commentLikes[comment.id] ? "#FF5C8A" : "text.secondary", p: 0.3 }}
                >
                  {commentLikes[comment.id] ? <FavoriteIcon sx={{ fontSize: 14 }} /> : <FavoriteBorderIcon sx={{ fontSize: 14 }} />}
                </IconButton>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>{comment.likes}</Typography>
                {comment.replies > 0 && (
                  <Typography variant="caption" sx={{ color: "text.secondary", ml: 1 }}>{"Reply (" + comment.replies + ")"}</Typography>
                )}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      {/* Comments Full Dialog */}
      <Dialog
        open={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        fullScreen
        PaperProps={{ sx: { bgcolor: "background.default" } }}
      >
        <Box sx={{ display: "flex", alignItems: "center", px: 1, py: 0.5, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <IconButton onClick={() => setCommentsOpen(false)} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
            <CloseIcon />
          </IconButton>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, ml: 1 }}>Comments ({POST_DATA.comments})</Typography>
        </Box>
        <List sx={{ flex: 1, overflowY: "auto", px: 1 }}>
          {COMMENTS_DATA.map((comment) => (
            <ListItem key={comment.id} sx={{ alignItems: "flex-start", gap: 1.5, px: 1, py: 1 }}>
              <UserAvatar src={comment.avatar} size={36} onClick={() => { setCommentsOpen(false); navigate("ProfileScreen"); }} />
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>{comment.username}</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>{comment.time}</Typography>
                </Box>
                <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.82rem", mt: 0.3 }}>{comment.text}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
                  <IconButton
                    size="small"
                    onClick={() => handleCommentLike(comment.id)}
                    sx={{ color: commentLikes[comment.id] ? "#FF5C8A" : "text.secondary", p: 0.3 }}
                  >
                    {commentLikes[comment.id] ? <FavoriteIcon sx={{ fontSize: 14 }} /> : <FavoriteBorderIcon sx={{ fontSize: 14 }} />}
                  </IconButton>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>{comment.likes}</Typography>
                  {comment.replies > 0 && (
                    <Typography variant="caption" sx={{ color: "text.secondary", ml: 1 }}>{"Reply (" + comment.replies + ")"}</Typography>
                  )}
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>
        <Box sx={{ px: 2, py: 1.5, borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 1, alignItems: "center" }}>
          <TextField
            fullWidth
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            size="small"
            variant="outlined"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
          />
          <IconButton sx={{ color: "#FFDC32", minWidth: 44, minHeight: 44 }} disabled={!commentText.trim()}>
            <SendIcon />
          </IconButton>
        </Box>
      </Dialog>

      {/* Save to Board Dialog */}
      <Dialog
        open={savesDialogOpen}
        onClose={() => setSavesDialogOpen(false)}
        PaperProps={{ sx: { bgcolor: "background.paper", borderRadius: 3, width: "90%", maxWidth: 360 } }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Save to Board</Typography>
            <IconButton size="small" onClick={() => setSavesDialogOpen(false)} sx={{ color: "text.secondary" }}>
              <CloseIcon />
            </IconButton>
          </Box>
          {boards.map((board) => (
            <Box
              key={board.name}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                py: 1,
                cursor: "pointer",
                borderRadius: 2,
                px: 1,
                "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
              }}
              onClick={() => { setSaved(true); setSavesDialogOpen(false); }}
            >
              <Box
                component="img"
                src={board.thumb}
                sx={{ width: 48, height: 48, borderRadius: 2, objectFit: "cover" }}
              />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{board.name}</Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>{board.count + " posts"}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Dialog>
    </Box>
  );
}