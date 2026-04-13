import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Fab from "@mui/material/Fab";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import AddIcon from "@mui/icons-material/Add";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PersonIcon from "@mui/icons-material/Person";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";

const POSTS = [
  {
    id: "1",
    image: "https://picsum.photos/400/500?random=1",
    title: "5 summer outfits you need this season",
    author: "stylebyemma",
    authorAvatar: "https://picsum.photos/40/40?random=11",
    likes: 2847,
    category: "Fashion",
  },
  {
    id: "2",
    image: "https://picsum.photos/400/600?random=2",
    title: "My go-to matcha latte recipe at home",
    author: "coffeewithsarah",
    authorAvatar: "https://picsum.photos/40/40?random=12",
    likes: 1523,
    category: "Food",
  },
  {
    id: "3",
    image: "https://picsum.photos/400/480?random=3",
    title: "Coastal grandmother aesthetic room tour",
    author: "homewithlivia",
    authorAvatar: "https://picsum.photos/40/40?random=13",
    likes: 4102,
    category: "Home",
  },
  {
    id: "4",
    image: "https://picsum.photos/400/520?random=4",
    title: "Hidden gems in Bali you haven't seen yet",
    author: "wanderlust_kai",
    authorAvatar: "https://picsum.photos/40/40?random=14",
    likes: 6731,
    category: "Travel",
  },
  {
    id: "5",
    image: "https://picsum.photos/400/460?random=5",
    title: "Everyday glow skincare routine for dry skin",
    author: "glowwithgrace",
    authorAvatar: "https://picsum.photos/40/40?random=15",
    likes: 3298,
    category: "Beauty",
  },
  {
    id: "6",
    image: "https://picsum.photos/400/540?random=6",
    title: "30-min pilates flow for beginners",
    author: "fitnesswithflo",
    authorAvatar: "https://picsum.photos/40/40?random=16",
    likes: 2156,
    category: "Fitness",
  },
];

const TABS = ["For You", "Following", "Fashion", "Food", "Travel", "Beauty", "Fitness", "Home"];

export default function HomeScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeTab, setActiveTab] = useState(0);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [navValue, setNavValue] = useState(0);

  const toggleLike = (id: string) => {
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNav = (newValue: number) => {
    setNavValue(newValue);
    const screens = ["HomeScreen", "SearchScreen", "CreatePostScreen", "NotificationsScreen", "ProfileScreen"];
    navigate(screens[newValue]);
  };

  return (
    <Box sx={{ bgcolor: "#0D0D0D", minHeight: "100dvh", pb: 8 }}>
      {/* Top App Bar */}
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#0D0D0D", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Toolbar sx={{ justifyContent: "space-between", minHeight: 56 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              color: "#FFE135",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontSize: 22,
            }}
          >
            🍋 Lemon8
          </Typography>
          <Box sx={{ display: "flex", gap: 0.5 }}>
            <IconButton onClick={() => navigate("SearchScreen")} sx={{ color: "rgba(255,255,255,0.8)", p: 1 }}>
              <SearchIcon />
            </IconButton>
            <IconButton onClick={() => navigate("ProfileScreen")} sx={{ p: 0.5 }}>
              <Avatar src="https://picsum.photos/40/40?random=99" sx={{ width: 32, height: 32 }} />
            </IconButton>
          </Box>
        </Toolbar>
        {/* Category Tabs */}
        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          variant="scrollable"
          scrollButtons={false}
          sx={{
            "& .MuiTabs-indicator": { bgcolor: "#FFE135", height: 2 },
            "& .MuiTab-root": {
              color: "rgba(255,255,255,0.45)",
              fontWeight: 600,
              textTransform: "none",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              fontSize: 13,
              minWidth: "auto",
              px: 1.5,
              py: 1,
            },
            "& .Mui-selected": { color: "#FFE135 !important" },
            px: 0.5,
          }}
        >
          {TABS.map((tab, i) => (
            <Tab key={tab} label={tab} />
          ))}
        </Tabs>
      </AppBar>

      {/* Masonry-style grid */}
      <Box
        sx={{
          columns: 2,
          columnGap: 1,
          px: 1,
          pt: 1.5,
        }}
      >
        {POSTS.map((post) => (
          <Box
            key={post.id}
            sx={{
              breakInside: "avoid",
              mb: 1,
              borderRadius: 2,
              overflow: "hidden",
              cursor: "pointer",
              bgcolor: "#1a1a1a",
            }}
            onClick={() => navigate("PostDetailScreen")}
          >
            <Box
              component="img"
              src={post.image}
              alt={post.title}
              sx={{ width: "100%", display: "block", objectFit: "cover" }}
            />
            <Box sx={{ p: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  color: "#fff",
                  fontWeight: 500,
                  lineHeight: 1.35,
                  fontSize: 12,
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  mb: 0.75,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {post.title}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("ProfileScreen");
                  }}
                >
                  <Avatar src={post.authorAvatar} sx={{ width: 18, height: 18 }} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: "rgba(255,255,255,0.5)",
                      fontSize: 10,
                      fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    }}
                  >
                    {post.author}
                  </Typography>
                </Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 0.3 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(post.id);
                  }}
                >
                  {likedPosts[post.id] ? (
                    <FavoriteIcon sx={{ fontSize: 13, color: "#ff4d6d" }} />
                  ) : (
                    <FavoriteBorderIcon sx={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }} />
                  )}
                  <Typography
                    variant="caption"
                    sx={{ color: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
                  >
                    {(likedPosts[post.id] ? post.likes + 1 : post.likes).toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      {/* Bottom Navigation */}
      <BottomNavigation
        value={navValue}
        onChange={(_, v) => handleNav(v)}
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "#0D0D0D",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          height: 64,
          "& .MuiBottomNavigationAction-root": {
            color: "rgba(255,255,255,0.4)",
            minWidth: 0,
            "&.Mui-selected": { color: "#FFE135" },
          },
        }}
      >
        <BottomNavigationAction label="Home" icon={<HomeIcon />} />
        <BottomNavigationAction label="Search" icon={<SearchIcon />} />
        <BottomNavigationAction
          label="Create"
          icon={
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: "#FFE135",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AddIcon sx={{ color: "#000", fontSize: 24 }} />
            </Box>
          }
        />
        <BottomNavigationAction label="Inbox" icon={<NotificationsIcon />} />
        <BottomNavigationAction label="Profile" icon={<PersonIcon />} />
      </BottomNavigation>
    </Box>
  );
}