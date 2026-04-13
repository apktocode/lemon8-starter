import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import MicIcon from "@mui/icons-material/Mic";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TagIcon from "@mui/icons-material/Tag";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { FollowButton } from "../components/FollowButton";

const USERS = [
  { id: "u1", username: "aurora.aesthetic", displayName: "Aurora • Lifestyle & Beauty", avatar: "https://picsum.photos/seed/user1/80/80", followers: "234K", bio: "Sharing daily moments & skincare tips ✨" },
  { id: "u2", username: "mingxii", displayName: "Ming Xi • Fashion Blogger", avatar: "https://picsum.photos/seed/user2/80/80", followers: "89K", bio: "Thrift queen 👑 NYC based" },
  { id: "u3", username: "plantmom.jade", displayName: "Jade • Plant Parent", avatar: "https://picsum.photos/seed/user3/80/80", followers: "45K", bio: "500+ plants & counting 🌿" },
];

const POSTS = [
  { id: "p1", image: "https://picsum.photos/seed/post1/300/400", title: "My 10-step Korean skincare routine that transformed my skin", author: "aurora.aesthetic", authorAvatar: "https://picsum.photos/seed/user1/40/40", likes: 12400 },
  { id: "p2", image: "https://picsum.photos/seed/post2/300/450", title: "Thrift haul from NYC — found the most amazing vintage pieces!", author: "mingxii", authorAvatar: "https://picsum.photos/seed/user2/40/40", likes: 8700 },
  { id: "p3", image: "https://picsum.photos/seed/post3/300/380", title: "How to propagate your monstera in 5 easy steps 🌿", author: "plantmom.jade", authorAvatar: "https://picsum.photos/seed/user3/40/40", likes: 5300 },
  { id: "p4", image: "https://picsum.photos/seed/post4/300/420", title: "Cozy winter morning routine aesthetic 🍵", author: "cozy.dawn", authorAvatar: "https://picsum.photos/seed/user4/40/40", likes: 19200 },
  { id: "p5", image: "https://picsum.photos/seed/post5/300/360", title: "Tokyo travel guide — hidden gems you MUST visit", author: "wanderlust.yuki", authorAvatar: "https://picsum.photos/seed/user5/40/40", likes: 23100 },
  { id: "p6", image: "https://picsum.photos/seed/post6/300/440", title: "Healthy meal prep for the whole week 🥗", author: "healthyeats.nina", authorAvatar: "https://picsum.photos/seed/user6/40/40", likes: 7800 },
];

const HASHTAGS = [
  { tag: "cottagecore", posts: "4.2M" },
  { tag: "skincarekorean", posts: "2.1M" },
  { tag: "thriftflip", posts: "987K" },
  { tag: "plantmom", posts: "765K" },
  { tag: "aestheticroom", posts: "643K" },
  { tag: "mealprep", posts: "512K" },
];

const LOCATIONS = [
  { id: "l1", name: "Shibuya, Tokyo", address: "Tokyo, Japan", distance: "About 6,842 mi" },
  { id: "l2", name: "Brooklyn Flea Market", address: "Brooklyn, New York, USA", distance: "About 2,290 mi" },
  { id: "l3", name: "Notting Hill", address: "London, United Kingdom", distance: "About 5,370 mi" },
  { id: "l4", name: "Covent Garden", address: "London, United Kingdom", distance: "About 5,370 mi" },
];

const VIDEOS = [
  { id: "v1", thumbnail: "https://picsum.photos/seed/vid1/300/400", title: "Morning skincare routine GRWM ✨", author: "glowup.maya", authorAvatar: "https://picsum.photos/seed/uv1/40/40", views: "1.2M", duration: "2:34" },
  { id: "v2", thumbnail: "https://picsum.photos/seed/vid2/300/400", title: "Thrift flip challenge — $10 outfit transformation!", author: "thrift.soph", authorAvatar: "https://picsum.photos/seed/uv2/40/40", views: "890K", duration: "4:12" },
  { id: "v3", thumbnail: "https://picsum.photos/seed/vid3/300/400", title: "Tokyo street food tour 🍜 must-try spots", author: "foodie.yuki", authorAvatar: "https://picsum.photos/seed/uv3/40/40", views: "2.1M", duration: "8:45" },
];

const TABS = ["Top", "Posts", "Users", "Hashtags", "Locations", "Videos"];

export default function SearchResultsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [query, setQuery] = useState("skincare routine");
  const [activeTab, setActiveTab] = useState(0);

  const formatLikes = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);

  const renderTopResults = () => (
    <Box>
      {/* Users section */}
      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", fontSize: "0.7rem" }}>
          People
        </Typography>
      </Box>
      {USERS.slice(0, 2).map((user) => (
        <Box
          key={user.id}
          onClick={() => navigate("ProfileScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: 2,
            py: 1.5,
            cursor: "pointer",
            minHeight: 72,
            "&:active": { bgcolor: alpha("#fff", 0.04) },
          }}
        >
          <Avatar src={user.avatar} sx={{ width: 48, height: 48 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#fff", fontSize: "0.9rem" }}>
              {user.username}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), fontSize: "0.78rem" }} noWrap>
              {user.displayName}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.35), fontSize: "0.72rem", display: "block" }}>
              {user.followers} followers
            </Typography>
          </Box>
          <FollowButton />
        </Box>
      ))}

      <Divider sx={{ borderColor: alpha("#fff", 0.06), my: 1 }} />

      {/* Posts grid */}
      <Box sx={{ px: 2, pt: 1, pb: 1 }}>
        <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", fontSize: "0.7rem" }}>
          Posts
        </Typography>
      </Box>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, px: 2 }}>
        {POSTS.slice(0, 4).map((post) => (
          <Box
            key={post.id}
            onClick={() => navigate("PostDetailScreen")}
            sx={{ cursor: "pointer", borderRadius: 2, overflow: "hidden", bgcolor: alpha("#fff", 0.05) }}
          >
            <Box
              component="img"
              src={post.image}
              alt={post.title}
              sx={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }}
            />
            <Box sx={{ p: 1 }}>
              <Typography variant="caption" sx={{ color: "#fff", fontWeight: 600, fontSize: "0.72rem", lineHeight: 1.3 }} noWrap>
                {post.title}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 0.5 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Avatar src={post.authorAvatar} sx={{ width: 16, height: 16 }} />
                  <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontSize: "0.65rem" }} noWrap>
                    {post.author}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                  <FavoriteIcon sx={{ fontSize: 10, color: alpha("#fff", 0.45) }} />
                  <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontSize: "0.65rem" }}>
                    {formatLikes(post.likes)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      <Divider sx={{ borderColor: alpha("#fff", 0.06), my: 2 }} />

      {/* Hashtags */}
      <Box sx={{ px: 2, pb: 1 }}>
        <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", fontSize: "0.7rem" }}>
          Hashtags
        </Typography>
      </Box>
      {HASHTAGS.slice(0, 3).map((ht) => (
        <Box
          key={ht.tag}
          onClick={() => navigate("SearchScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: 2,
            py: 1.3,
            cursor: "pointer",
            minHeight: 52,
            "&:active": { bgcolor: alpha("#fff", 0.04) },
          }}
        >
          <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: alpha("#FFD700", 0.1), display: "flex", alignItems: "center", justifyContent: "center" }}>
            <TagIcon sx={{ fontSize: 20, color: "#FFD700" }} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#fff", fontSize: "0.9rem" }}>
              #{ht.tag}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontSize: "0.75rem" }}>
              {ht.posts} posts
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );

  const renderPostsResults = () => (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, px: 2, pt: 2 }}>
      {POSTS.map((post) => (
        <Box
          key={post.id}
          onClick={() => navigate("PostDetailScreen")}
          sx={{ cursor: "pointer", borderRadius: 2, overflow: "hidden", bgcolor: alpha("#fff", 0.05) }}
        >
          <Box
            component="img"
            src={post.image}
            alt={post.title}
            sx={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }}
          />
          <Box sx={{ p: 1 }}>
            <Typography variant="caption" sx={{ color: "#fff", fontWeight: 600, fontSize: "0.72rem", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {post.title}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 0.5 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Avatar src={post.authorAvatar} sx={{ width: 16, height: 16 }} />
                <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontSize: "0.65rem" }} noWrap>
                  {post.author}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                <FavoriteIcon sx={{ fontSize: 10, color: alpha("#fff", 0.45) }} />
                <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontSize: "0.65rem" }}>
                  {formatLikes(post.likes)}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );

  const renderUsersResults = () => (
    <Box>
      {USERS.map((user) => (
        <Box
          key={user.id}
          onClick={() => navigate("ProfileScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: 2,
            py: 1.5,
            cursor: "pointer",
            minHeight: 72,
            "&:active": { bgcolor: alpha("#fff", 0.04) },
          }}
        >
          <Avatar src={user.avatar} sx={{ width: 52, height: 52 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#fff", fontSize: "0.9rem" }}>
              {user.username}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.5), fontSize: "0.78rem" }} noWrap>
              {user.bio}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.35), fontSize: "0.72rem", display: "block" }}>
              {user.followers} followers
            </Typography>
          </Box>
          <FollowButton />
        </Box>
      ))}
    </Box>
  );

  const renderHashtagsResults = () => (
    <Box>
      {HASHTAGS.map((ht) => (
        <Box
          key={ht.tag}
          onClick={() => navigate("SearchScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: 2,
            py: 1.5,
            cursor: "pointer",
            minHeight: 60,
            "&:active": { bgcolor: alpha("#fff", 0.04) },
          }}
        >
          <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: alpha("#FFD700", 0.1), display: "flex", alignItems: "center", justifyContent: "center" }}>
            <TagIcon sx={{ fontSize: 22, color: "#FFD700" }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#fff", fontSize: "0.95rem" }}>
              #{ht.tag}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontSize: "0.78rem" }}>
              {ht.posts} posts
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );

  const renderLocationsResults = () => (
    <Box>
      {LOCATIONS.map((loc) => (
        <Box
          key={loc.id}
          onClick={() => navigate("SearchScreen")}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            px: 2,
            py: 1.5,
            cursor: "pointer",
            minHeight: 64,
            "&:active": { bgcolor: alpha("#fff", 0.04) },
          }}
        >
          <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: alpha("#4fc3f7", 0.1), display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LocationOnIcon sx={{ fontSize: 22, color: "#4fc3f7" }} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#fff", fontSize: "0.9rem" }}>
              {loc.name}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontSize: "0.75rem" }} noWrap>
              {loc.address}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.3), fontSize: "0.7rem", display: "block" }}>
              {loc.distance}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );

  const renderVideosResults = () => (
    <Box sx={{ px: 2, pt: 2, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
      {VIDEOS.map((vid) => (
        <Box
          key={vid.id}
          onClick={() => navigate("PostDetailScreen")}
          sx={{ cursor: "pointer", borderRadius: 2, overflow: "hidden", bgcolor: alpha("#fff", 0.05) }}
        >
          <Box sx={{ position: "relative" }}>
            <Box
              component="img"
              src={vid.thumbnail}
              alt={vid.title}
              sx={{ width: "100%", aspectRatio: "9/16", objectFit: "cover", display: "block" }}
            />
            <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <PlayCircleFilledIcon sx={{ fontSize: 40, color: alpha("#fff", 0.85) }} />
            </Box>
            <Box sx={{ position: "absolute", bottom: 6, right: 6, bgcolor: alpha("#000", 0.7), borderRadius: 1, px: 0.7, py: 0.2 }}>
              <Typography variant="caption" sx={{ color: "#fff", fontSize: "0.65rem", fontWeight: 700 }}>
                {vid.duration}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ p: 1 }}>
            <Typography variant="caption" sx={{ color: "#fff", fontWeight: 600, fontSize: "0.72rem", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {vid.title}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
              <Avatar src={vid.authorAvatar} sx={{ width: 14, height: 14 }} />
              <Typography variant="caption" sx={{ color: alpha("#fff", 0.45), fontSize: "0.65rem" }} noWrap>
                {vid.author}
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: alpha("#fff", 0.3), fontSize: "0.65rem" }}>
              {vid.views} views
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );

  const tabContent = [
    renderTopResults,
    renderPostsResults,
    renderUsersResults,
    renderHashtagsResults,
    renderLocationsResults,
    renderVideosResults,
  ];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#0a0a0f", overflow: "hidden" }}>
      {/* Search bar */}
      <Box sx={{ px: 2, pt: 2.5, pb: 1, bgcolor: "#0a0a0f" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton onClick={() => navigate("SearchScreen")} sx={{ color: "#fff", p: 0.5, minWidth: 40, minHeight: 40 }}>
            <ArrowBackIcon />
          </IconButton>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              bgcolor: alpha("#fff", 0.09),
              borderRadius: 3,
              px: 1.5,
              height: 44,
              border: `1px solid ${alpha("#fff", 0.12)}`,
            }}
          >
            <SearchIcon sx={{ color: alpha("#fff", 0.4), fontSize: 20, mr: 1, flexShrink: 0 }} />
            <InputBase
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{
                flex: 1,
                color: "#fff",
                fontSize: "0.9rem",
                "& input::placeholder": { color: alpha("#fff", 0.4) },
              }}
            />
            {query.length > 0 && (
              <IconButton size="small" onClick={() => setQuery("")} sx={{ color: alpha("#fff", 0.4), p: 0.3, minWidth: 28, minHeight: 28 }}>
                <CloseIcon sx={{ fontSize: 16 }} />
              </IconButton>
            )}
            <IconButton size="small" sx={{ color: alpha("#fff", 0.5), p: 0.3, minWidth: 28, minHeight: 28 }}>
              <CameraAltIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <IconButton size="small" sx={{ color: alpha("#fff", 0.5), p: 0.3, minWidth: 28, minHeight: 28 }}>
              <MicIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* Tab bar */}
      <Box
        sx={{
          display: "flex",
          overflowX: "auto",
          px: 2,
          pb: 1,
          gap: 1,
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
        }}
      >
        {TABS.map((tab, i) => (
          <Chip
            key={tab}
            label={tab}
            onClick={() => setActiveTab(i)}
            sx={{
              flexShrink: 0,
              height: 34,
              fontSize: "0.82rem",
              fontWeight: activeTab === i ? 700 : 500,
              bgcolor: activeTab === i ? "#FFD700" : alpha("#fff", 0.08),
              color: activeTab === i ? "#000" : alpha("#fff", 0.75),
              cursor: "pointer",
              border: "none",
              "&:hover": { bgcolor: activeTab === i ? "#FFC200" : alpha("#fff", 0.12) },
            }}
          />
        ))}
      </Box>

      <Divider sx={{ borderColor: alpha("#fff", 0.07) }} />

      {/* Results */}
      <Box sx={{ flex: 1, overflowY: "auto", pb: 2 }}>
        {tabContent[activeTab]()}
        <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
          <CircularProgress size={24} sx={{ color: alpha("#fff", 0.3) }} />
        </Box>
      </Box>
    </Box>
  );
}