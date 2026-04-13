import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Divider from "@mui/material/Divider";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import SettingsIcon from "@mui/icons-material/Settings";
import ShareIcon from "@mui/icons-material/Share";
import GridOnIcon from "@mui/icons-material/GridOn";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import CollectionsIcon from "@mui/icons-material/Collections";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PersonIcon from "@mui/icons-material/Person";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";

const MOCK_USER = {
  id: "me",
  username: "@zoeylemonlife",
  displayName: "Zoey Chen",
  bio: "lifestyle | wellness | food enthusiast 🍋\nLos Angeles, CA\nlemon8.app/zoeylemonlife",
  pronouns: "She",
  avatar: "https://picsum.photos/seed/zoey/200/200",
  followers: 12400,
  following: 843,
  likes: 89200,
  isOwnProfile: true,
};

const MOCK_POSTS = [
  { id: "1", image: "https://picsum.photos/seed/post1/300/400", title: "Morning skincare routine for glowing skin ✨", likes: 2340 },
  { id: "2", image: "https://picsum.photos/seed/post2/300/400", title: "Easy avocado toast 3 ways 🥑", likes: 1820 },
  { id: "3", image: "https://picsum.photos/seed/post3/300/400", title: "My NYC apartment tour 🗽", likes: 5100 },
  { id: "4", image: "https://picsum.photos/seed/post4/300/400", title: "Summer outfit ideas for petite girls", likes: 3400 },
  { id: "5", image: "https://picsum.photos/seed/post5/300/400", title: "Best matcha spots in LA ☕", likes: 980 },
  { id: "6", image: "https://picsum.photos/seed/post6/300/400", title: "Pilates beginner guide 💪", likes: 4200 },
];

const MOCK_COLLECTIONS = [
  { id: "c1", image: "https://picsum.photos/seed/coll1/300/400", title: "Skincare Favorites", likes: 450 },
  { id: "c2", image: "https://picsum.photos/seed/coll2/300/400", title: "Recipes I Love", likes: 310 },
  { id: "c3", image: "https://picsum.photos/seed/coll3/300/400", title: "Travel Inspo", likes: 890 },
  { id: "c4", image: "https://picsum.photos/seed/coll4/300/400", title: "Workout Plans", likes: 220 },
];

function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

interface MiniPostCardProps {
  id: string;
  image: string;
  title: string;
  likes: number;
  onClick: () => void;
}

function MiniPostCard({ image, title, likes, onClick }: MiniPostCardProps) {
  return (
    <Box
      onClick={onClick}
      sx={{
        position: "relative",
        borderRadius: 2,
        overflow: "hidden",
        cursor: "pointer",
        aspectRatio: "3/4",
        bgcolor: "rgba(255,255,255,0.05)",
        "&:active": { opacity: 0.8 },
      }}
    >
      <Box
        component="img"
        src={image}
        alt={title}
        sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(transparent, rgba(0,0,0,0.65))",
          p: 1,
        }}
      >
        <Typography variant="caption" sx={{ color: "#fff", fontSize: "0.7rem", lineHeight: 1.2, display: "block" }}>
          {title}
        </Typography>
        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.75)", fontSize: "0.68rem" }}>
          ❤️ {formatCount(likes)}
        </Typography>
      </Box>
    </Box>
  );
}

export default function ProfileScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [tab, setTab] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);
  const [bottomNav] = useState(4);

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      {/* Top App Bar */}
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Toolbar sx={{ minHeight: 56, px: 1 }}>
          <Typography variant="h6" sx={{ flex: 1, fontWeight: 700, fontSize: "1rem", color: "text.primary" }}>
            {MOCK_USER.username}
          </Typography>
          <IconButton onClick={() => navigate("SettingsScreen")} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
            <SettingsIcon />
          </IconButton>
          <IconButton onClick={() => setShareOpen(true)} sx={{ color: "text.primary", minWidth: 44, minHeight: 44 }}>
            <ShareIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Scrollable Content */}
      <Box sx={{ flex: 1, overflowY: "auto", pb: 9 }}>
        {/* Profile Header */}
        <Box sx={{ px: 2, pt: 2.5, pb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
            <Avatar
              src={MOCK_USER.avatar}
              sx={{ width: 84, height: 84, border: "2px solid rgba(255,214,0,0.4)", cursor: "pointer" }}
            />
            {/* Stats Row */}
            <Box sx={{ flex: 1, pt: 0.5 }}>
              <Box sx={{ display: "flex", justifyContent: "space-around", mb: 1 }}>
                <Box
                  sx={{ textAlign: "center", cursor: "pointer", px: 1 }}
                  onClick={() => navigate("ProfileScreen")}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.1, color: "text.primary" }}>
                    {formatCount(MOCK_USER.following)}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
                    Following
                  </Typography>
                </Box>
                <Box
                  sx={{ textAlign: "center", cursor: "pointer", px: 1 }}
                  onClick={() => navigate("ProfileScreen")}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.1, color: "text.primary" }}>
                    {formatCount(MOCK_USER.followers)}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
                    Followers
                  </Typography>
                </Box>
                <Box sx={{ textAlign: "center", px: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.1, color: "text.primary" }}>
                    {formatCount(MOCK_USER.likes)}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem" }}>
                    Likes
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Name & Bio */}
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mt: 1, color: "text.primary" }}>
            {MOCK_USER.displayName}
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem" }}>
            {MOCK_USER.pronouns}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", mt: 0.5, fontSize: "0.85rem", whiteSpace: "pre-line", lineHeight: 1.5 }}
          >
            {MOCK_USER.bio}
          </Typography>

          {/* Action Buttons */}
          <Box sx={{ display: "flex", gap: 1, mt: 1.5 }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate("SettingsScreen")}
              sx={{
                borderColor: "rgba(255,255,255,0.25)",
                color: "text.primary",
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                minHeight: 36,
                fontSize: "0.85rem",
              }}
            >
              Edit Profile
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate("SettingsScreen")}
              sx={{
                borderColor: "rgba(255,255,255,0.25)",
                color: "text.primary",
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                minHeight: 36,
                fontSize: "0.85rem",
              }}
            >
              Share Profile
            </Button>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mt: 1 }} />

        {/* Tabs */}
        <Tabs
          value={tab}
          onChange={(_e, v) => setTab(v)}
          variant="fullWidth"
          sx={{
            minHeight: 44,
            "& .MuiTabs-indicator": { bgcolor: "primary.main" },
            "& .MuiTab-root": { minHeight: 44, color: "text.secondary" },
            "& .Mui-selected": { color: "primary.main" },
          }}
        >
          <Tab icon={<GridOnIcon fontSize="small" />} />
          <Tab icon={<BookmarkIcon fontSize="small" />} />
          <Tab icon={<CollectionsIcon fontSize="small" />} />
        </Tabs>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        {/* Grid Content */}
        <Box sx={{ p: 1 }}>
          {tab === 0 && (
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
              {MOCK_POSTS.map((post) => (
                <MiniPostCard
                  key={post.id}
                  id={post.id}
                  image={post.image}
                  title={post.title}
                  likes={post.likes}
                  onClick={() => navigate("PostDetailScreen")}
                />
              ))}
            </Box>
          )}
          {tab === 1 && (
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
              {MOCK_POSTS.slice(0, 4).map((post) => (
                <MiniPostCard
                  key={post.id}
                  id={post.id}
                  image={post.image}
                  title={post.title}
                  likes={post.likes}
                  onClick={() => navigate("PostDetailScreen")}
                />
              ))}
            </Box>
          )}
          {tab === 2 && (
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
              {MOCK_COLLECTIONS.map((col) => (
                <MiniPostCard
                  key={col.id}
                  id={col.id}
                  image={col.image}
                  title={col.title}
                  likes={col.likes}
                  onClick={() => navigate("PostDetailScreen")}
                />
              ))}
            </Box>
          )}
        </Box>
      </Box>

      {/* Bottom Navigation */}
      <BottomNavigation
        value={bottomNav}
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "background.paper",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          height: 64,
          zIndex: 100,
        }}
      >
        <BottomNavigationAction icon={<HomeIcon />} onClick={() => navigate("HomeScreen")} sx={{ color: "text.secondary", "&.Mui-selected": { color: "primary.main" } }} />
        <BottomNavigationAction icon={<SearchIcon />} onClick={() => navigate("ExploreScreen")} sx={{ color: "text.secondary", "&.Mui-selected": { color: "primary.main" } }} />
        <BottomNavigationAction icon={<AddIcon />} onClick={() => navigate("CreatePostScreen")} sx={{ color: "text.secondary", "&.Mui-selected": { color: "primary.main" } }} />
        <BottomNavigationAction icon={<NotificationsIcon />} onClick={() => navigate("NotificationsScreen")} sx={{ color: "text.secondary", "&.Mui-selected": { color: "primary.main" } }} />
        <BottomNavigationAction icon={<PersonIcon />} onClick={() => navigate("ProfileScreen")} sx={{ color: "primary.main" }} />
      </BottomNavigation>

      {/* Share Dialog */}
      <Dialog open={shareOpen} onClose={() => setShareOpen(false)} PaperProps={{ sx: { bgcolor: "background.paper", borderRadius: 3 } }}>
        <DialogTitle sx={{ color: "text.primary", fontWeight: 700 }}>Share Profile</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: "text.secondary" }}>
            Share your Lemon8 profile with friends and followers!
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShareOpen(false)} sx={{ color: "text.secondary" }}>Cancel</Button>
          <Button onClick={() => setShareOpen(false)} variant="contained" sx={{ bgcolor: "primary.main" }}>Copy Link</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}