import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PersonIcon from "@mui/icons-material/Person";
import CloseIcon from "@mui/icons-material/Close";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const TRENDING_TOPICS = [
  "#SummerOutfits",
  "#MatcjaLatte",
  "#CoastalGrandma",
  "#BaliHiddenGems",
  "#SkincareRoutine",
  "#PilatesAtHome",
  "#BookishVibes",
  "#CleanEating",
  "#TravelDiaries",
  "#ApartmentDecor",
];

const TRENDING_POSTS = [
  { id: "t1", image: "https://picsum.photos/200/260?random=21", title: "Spring capsule wardrobe essentials", category: "Fashion" },
  { id: "t2", image: "https://picsum.photos/200/230?random=22", title: "Aesthetic cafe in NYC you must try", category: "Food" },
  { id: "t3", image: "https://picsum.photos/200/280?random=23", title: "Tokyo travel guide 2024", category: "Travel" },
  { id: "t4", image: "https://picsum.photos/200/250?random=24", title: "Glass skin routine step by step", category: "Beauty" },
  { id: "t5", image: "https://picsum.photos/200/240?random=25", title: "Minimalist home office setup", category: "Home" },
  { id: "t6", image: "https://picsum.photos/200/270?random=26", title: "5 books I read this month", category: "Books" },
];

const SEARCH_RESULTS_POSTS = [
  { id: "r1", image: "https://picsum.photos/200/260?random=31", title: "Best summer fashion picks" },
  { id: "r2", image: "https://picsum.photos/200/240?random=32", title: "Summer beauty essentials" },
  { id: "r3", image: "https://picsum.photos/200/280?random=33", title: "Outfits for hot weather" },
  { id: "r4", image: "https://picsum.photos/200/250?random=34", title: "Vacation packing list 2024" },
];

const SEARCH_RESULTS_USERS = [
  { id: "u1", avatar: "https://picsum.photos/40/40?random=41", name: "stylebyemma", handle: "@stylebyemma", followers: "124K" },
  { id: "u2", avatar: "https://picsum.photos/40/40?random=42", name: "fashionwithfaye", handle: "@fashionwithfaye", followers: "89K" },
  { id: "u3", avatar: "https://picsum.photos/40/40?random=43", name: "trendsetterkai", handle: "@trendsetterkai", followers: "53K" },
];

const CATEGORIES = ["All", "Posts", "Creators", "Hashtags"];

export default function SearchScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("");
  const [categoryTab, setCategoryTab] = useState(0);
  const [navValue, setNavValue] = useState(1);

  const handleNav = (newValue: number) => {
    setNavValue(newValue);
    const screens = ["HomeScreen", "SearchScreen", "CreatePostScreen", "NotificationsScreen", "ProfileScreen"];
    navigate(screens[newValue]);
  };

  const isSearching = query.length > 0;

  return (
    <Box sx={{ bgcolor: "#0D0D0D", minHeight: "100dvh", pb: 9 }}>
      {/* Search Bar */}
      <Box sx={{ px: 2, pt: 2, pb: 1, position: "sticky", top: 0, bgcolor: "#0D0D0D", zIndex: 10 }}>
        <TextField
          fullWidth
          placeholder="Search posts, creators, hashtags..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "rgba(255,255,255,0.4)", fontSize: 20 }} />
              </InputAdornment>
            ),
            endAdornment: query ? (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => setQuery("")} sx={{ color: "rgba(255,255,255,0.4)" }}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              bgcolor: "#1a1a1a",
              borderRadius: 3,
              color: "#fff",
              "& fieldset": { borderColor: "rgba(255,255,255,0.1)" },
              "&:hover fieldset": { borderColor: "rgba(255,255,255,0.25)" },
              "&.Mui-focused fieldset": { borderColor: "#FFE135" },
            },
            "& input": { py: 1.25, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" },
            "& input::placeholder": { color: "rgba(255,255,255,0.35)" },
          }}
        />

        {/* Category Tabs */}
        {isSearching && (
          <Tabs
            value={categoryTab}
            onChange={(_, v) => setCategoryTab(v)}
            variant="scrollable"
            scrollButtons={false}
            sx={{
              mt: 1,
              "& .MuiTabs-indicator": { bgcolor: "#FFE135" },
              "& .MuiTab-root": {
                color: "rgba(255,255,255,0.45)",
                fontWeight: 600,
                textTransform: "none",
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                fontSize: 13,
                minWidth: "auto",
                px: 1.5,
                py: 0.75,
              },
              "& .Mui-selected": { color: "#FFE135 !important" },
            }}
          >
            {CATEGORIES.map((cat) => <Tab key={cat} label={cat} />)}
          </Tabs>
        )}
      </Box>

      {!isSearching ? (
        /* Discover / Trending */
        <Box sx={{ px: 2 }}>
          {/* Trending Topics */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <TrendingUpIcon sx={{ color: "#FFE135", fontSize: 18 }} />
              <Typography
                variant="subtitle2"
                sx={{ color: "#fff", fontWeight: 700, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
              >
                Trending Topics
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
              {TRENDING_TOPICS.map((topic) => (
                <Chip
                  key={topic}
                  label={topic}
                  onClick={() => setQuery(topic.replace("#", ""))}
                  size="small"
                  sx={{
                    bgcolor: "rgba(255,225,53,0.12)",
                    color: "#FFE135",
                    fontWeight: 600,
                    fontSize: 12,
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                    cursor: "pointer",
                    "&:hover": { bgcolor: "rgba(255,225,53,0.2)" },
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Trending Posts Grid */}
          <Typography
            variant="subtitle2"
            sx={{ color: "#fff", fontWeight: 700, mb: 1.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
          >
            Trending Now
          </Typography>
          <Box sx={{ columns: 2, columnGap: 1 }}>
            {TRENDING_POSTS.map((post) => (
              <Box
                key={post.id}
                onClick={() => navigate("PostDetailScreen")}
                sx={{ breakInside: "avoid", mb: 1, borderRadius: 2, overflow: "hidden", cursor: "pointer", bgcolor: "#1a1a1a" }}
              >
                <Box
                  component="img"
                  src={post.image}
                  alt={post.title}
                  sx={{ width: "100%", display: "block", objectFit: "cover" }}
                />
                <Box sx={{ p: 0.75 }}>
                  <Chip
                    label={post.category}
                    size="small"
                    sx={{ bgcolor: "rgba(255,225,53,0.12)", color: "#FFE135", fontSize: 10, height: 18, mb: 0.5 }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#fff",
                      display: "block",
                      lineHeight: 1.3,
                      fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                      fontSize: 11,
                    }}
                  >
                    {post.title}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      ) : (
        /* Search Results */
        <Box sx={{ px: 2 }}>
          {(categoryTab === 0 || categoryTab === 1) && (
            <>
              <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.5)", mb: 1.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                Posts for "{query}"
              </Typography>
              <Box sx={{ columns: 2, columnGap: 1, mb: 2 }}>
                {SEARCH_RESULTS_POSTS.map((post) => (
                  <Box
                    key={post.id}
                    onClick={() => navigate("PostDetailScreen")}
                    sx={{ breakInside: "avoid", mb: 1, borderRadius: 2, overflow: "hidden", cursor: "pointer", bgcolor: "#1a1a1a" }}
                  >
                    <Box component="img" src={post.image} alt={post.title} sx={{ width: "100%", display: "block" }} />
                    <Box sx={{ p: 0.75 }}>
                      <Typography variant="caption" sx={{ color: "#fff", fontSize: 11, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                        {post.title}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </>
          )}

          {(categoryTab === 0 || categoryTab === 2) && (
            <>
              <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.5)", mb: 1.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                Creators
              </Typography>
              {SEARCH_RESULTS_USERS.map((user) => (
                <Box
                  key={user.id}
                  onClick={() => navigate("ProfileScreen")}
                  sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1, cursor: "pointer" }}
                >
                  <Avatar src={user.avatar} sx={{ width: 44, height: 44 }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ color: "#fff", fontWeight: 600, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                      {user.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.45)", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                      {user.handle} · {user.followers} followers
                    </Typography>
                  </Box>
                </Box>
              ))}
            </>
          )}
        </Box>
      )}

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
            <Box sx={{ width: 40, height: 40, bgcolor: "#FFE135", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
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