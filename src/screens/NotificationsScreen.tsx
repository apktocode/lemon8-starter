import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemText from "@mui/material/ListItemText";
import Badge from "@mui/material/Badge";
import Divider from "@mui/material/Divider";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { alpha } from "@mui/material/styles";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import AddBoxIcon from "@mui/icons-material/AddBox";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PersonIcon from "@mui/icons-material/Person";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import MailIcon from "@mui/icons-material/Mail";

const messageThreads = [
  {
    id: "t1",
    username: "sakura_lifestyle",
    avatar: "https://picsum.photos/seed/u1/80/80",
    lastMessage: "Omg that cafe looks amazing! Where is it?",
    timestamp: "2h",
    unread: 3,
    stranger: false,
  },
  {
    id: "t2",
    username: "travel.with.mia",
    avatar: "https://picsum.photos/seed/u2/80/80",
    lastMessage: "Thanks for sharing your recipe! I tried it and loved it",
    timestamp: "5h",
    unread: 0,
    stranger: false,
  },
  {
    id: "t3",
    username: "aesthetic_daily",
    avatar: "https://picsum.photos/seed/u3/80/80",
    lastMessage: "Hey! Love your content, wanna collab?",
    timestamp: "Yesterday",
    unread: 1,
    stranger: true,
  },
  {
    id: "t4",
    username: "foodie_adventures",
    avatar: "https://picsum.photos/seed/u4/80/80",
    lastMessage: "That pasta recipe is everything 😍",
    timestamp: "2d",
    unread: 0,
    stranger: false,
  },
];

const notifications = [
  {
    id: "n1",
    type: "like",
    avatar: "https://picsum.photos/seed/n1/80/80",
    username: "pink.aesthetic",
    text: "liked your post",
    postThumbnail: "https://picsum.photos/seed/p1/80/80",
    timestamp: "1h",
  },
  {
    id: "n2",
    type: "follow",
    avatar: "https://picsum.photos/seed/n2/80/80",
    username: "sunflower_vibes",
    text: "started following you",
    postThumbnail: null,
    timestamp: "3h",
  },
  {
    id: "n3",
    type: "comment",
    avatar: "https://picsum.photos/seed/n3/80/80",
    username: "wanderlust_kiki",
    text: "commented: \"This is so beautiful! Where was this taken?\"",
    postThumbnail: "https://picsum.photos/seed/p2/80/80",
    timestamp: "6h",
  },
  {
    id: "n4",
    type: "like",
    avatar: "https://picsum.photos/seed/n4/80/80",
    username: "cozy.corners",
    text: "liked your post",
    postThumbnail: "https://picsum.photos/seed/p3/80/80",
    timestamp: "Yesterday",
  },
  {
    id: "n5",
    type: "follow",
    avatar: "https://picsum.photos/seed/n5/80/80",
    username: "minimal.luxe",
    text: "started following you",
    postThumbnail: null,
    timestamp: "Yesterday",
  },
  {
    id: "n6",
    type: "comment",
    avatar: "https://picsum.photos/seed/n6/80/80",
    username: "cafe_hopper",
    text: "commented: \"I went there last week too! Amazing vibes\"",
    postThumbnail: "https://picsum.photos/seed/p4/80/80",
    timestamp: "2d",
  },
];

const messageRequestCount = 4;

export default function NotificationsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [tab, setTab] = useState(0);
  const [bottomNav, setBottomNav] = useState(3);

  const getNotifIcon = (type: string) => {
    if (type === "like") return <FavoriteIcon sx={{ fontSize: 14, color: "#ff4b8b" }} />;
    if (type === "follow") return <PersonAddIcon sx={{ fontSize: 14, color: "#4db6ff" }} />;
    return <ChatBubbleIcon sx={{ fontSize: 14, color: "#a0f0b0" }} />;
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#0f0f0f" }}>
      {/* Top App Bar */}
      <Box sx={{ px: 2, pt: 2, pb: 1, bgcolor: "#0f0f0f" }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: "#fff", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          Inbox
        </Typography>
      </Box>

      {/* Tabs */}
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{
          px: 1,
          "& .MuiTab-root": { color: "#999", fontWeight: 600, fontSize: 14, textTransform: "none", minWidth: 0, flex: 1, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" },
          "& .Mui-selected": { color: "#fff" },
          "& .MuiTabs-indicator": { bgcolor: "#ff4b8b", height: 2 },
        }}
      >
        <Tab label="Messages" />
        <Tab label="Notifications" />
      </Tabs>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {tab === 0 && (
          <Box>
            {/* Message Requests Row */}
            <ListItem
              onClick={() => navigate("NotificationsScreen")}
              sx={{
                cursor: "pointer",
                px: 2,
                py: 1.5,
                "&:hover": { bgcolor: alpha("#fff", 0.05) },
              }}
            >
              <ListItemAvatar>
                <Badge badgeContent={messageRequestCount} color="error">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      bgcolor: alpha("#ff4b8b", 0.15),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <MailIcon sx={{ color: "#ff4b8b", fontSize: 24 }} />
                  </Box>
                </Badge>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography sx={{ fontWeight: 700, color: "#fff", fontSize: 15, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                    Message Requests
                  </Typography>
                }
                secondary={
                  <Typography sx={{ color: "#888", fontSize: 13, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                    {messageRequestCount} pending requests
                  </Typography>
                }
                sx={{ ml: 1 }}
              />
              <ChevronRightIcon sx={{ color: "#666" }} />
            </ListItem>

            <Divider sx={{ borderColor: alpha("#fff", 0.08), mx: 2 }} />

            <List disablePadding>
              {messageThreads.map((thread, index) => (
                <Box key={thread.id}>
                  <ListItem
                    onClick={() => navigate("NotificationsScreen")}
                    sx={{
                      cursor: "pointer",
                      px: 2,
                      py: 1.5,
                      "&:hover": { bgcolor: alpha("#fff", 0.05) },
                    }}
                  >
                    <ListItemAvatar>
                      <Badge
                        badgeContent={thread.unread > 0 ? thread.unread : null}
                        color="error"
                        sx={{ "& .MuiBadge-badge": { fontSize: 10, minWidth: 18, height: 18 } }}
                      >
                        <Avatar
                          src={thread.avatar}
                          sx={{
                            width: 50,
                            height: 50,
                            border: thread.unread > 0 ? "2px solid #ff4b8b" : "2px solid transparent",
                          }}
                        />
                      </Badge>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                          <Typography
                            sx={{
                              fontWeight: thread.unread > 0 ? 700 : 500,
                              color: "#fff",
                              fontSize: 15,
                              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                            }}
                          >
                            {thread.username}
                          </Typography>
                          {thread.stranger && (
                            <Chip
                              label="New"
                              size="small"
                              sx={{
                                height: 18,
                                fontSize: 10,
                                bgcolor: alpha("#ff4b8b", 0.2),
                                color: "#ff4b8b",
                                "& .MuiChip-label": { px: 0.8 },
                              }}
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        <Typography
                          sx={{
                            color: thread.unread > 0 ? "#ccc" : "#888",
                            fontSize: 13,
                            fontWeight: thread.unread > 0 ? 500 : 400,
                            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            maxWidth: 200,
                          }}
                        >
                          {thread.lastMessage}
                        </Typography>
                      }
                      sx={{ ml: 1 }}
                    />
                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", minWidth: 50 }}>
                      <Typography sx={{ color: "#666", fontSize: 12, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                        {thread.timestamp}
                      </Typography>
                    </Box>
                  </ListItem>
                  {index < messageThreads.length - 1 && (
                    <Divider sx={{ borderColor: alpha("#fff", 0.05), ml: 10 }} />
                  )}
                </Box>
              ))}
            </List>
          </Box>
        )}

        {tab === 1 && (
          <List disablePadding>
            {notifications.map((notif, index) => (
              <Box key={notif.id}>
                <ListItem
                  onClick={() => notif.type === "follow" ? navigate("ProfileScreen") : navigate("PostDetailScreen")}
                  sx={{
                    cursor: "pointer",
                    px: 2,
                    py: 1.5,
                    "&:hover": { bgcolor: alpha("#fff", 0.05) },
                  }}
                >
                  <ListItemAvatar sx={{ position: "relative", minWidth: 56 }}>
                    <Avatar src={notif.avatar} sx={{ width: 44, height: 44 }} />
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: -2,
                        right: 4,
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        bgcolor: "#1e1e1e",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1.5px solid #1e1e1e",
                      }}
                    >
                      {getNotifIcon(notif.type)}
                    </Box>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography sx={{ color: "#fff", fontSize: 14, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                        <span style={{ fontWeight: 700 }}>{notif.username}</span>{" "}
                        <span style={{ color: "#ccc" }}>{notif.text}</span>
                      </Typography>
                    }
                    secondary={
                      <Typography sx={{ color: "#666", fontSize: 12, mt: 0.25, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                        {notif.timestamp}
                      </Typography>
                    }
                    sx={{ ml: 1 }}
                  />
                  {notif.postThumbnail && (
                    <Box
                      component="img"
                      src={notif.postThumbnail}
                      sx={{ width: 44, height: 44, borderRadius: 1, objectFit: "cover", ml: 1, flexShrink: 0 }}
                    />
                  )}
                </ListItem>
                {index < notifications.length - 1 && (
                  <Divider sx={{ borderColor: alpha("#fff", 0.05), ml: 10 }} />
                )}
              </Box>
            ))}
          </List>
        )}
      </Box>

      {/* Bottom Navigation */}
      <Paper elevation={0} sx={{ borderTop: "1px solid", borderColor: alpha("#fff", 0.08) }}>
        <BottomNavigation
          value={bottomNav}
          onChange={(_, v) => {
            setBottomNav(v);
            const screens = ["HomeScreen", "SearchScreen", "CreatePostScreen", "NotificationsScreen", "ProfileScreen"];
            navigate(screens[v]);
          }}
          sx={{ bgcolor: "#0f0f0f", "& .MuiBottomNavigationAction-root": { color: "#666", minWidth: 0 }, "& .Mui-selected": { color: "#ff4b8b" } }}
        >
          <BottomNavigationAction icon={<HomeIcon />} />
          <BottomNavigationAction icon={<SearchIcon />} />
          <BottomNavigationAction icon={<AddBoxIcon />} />
          <BottomNavigationAction icon={<Badge badgeContent={4} color="error"><NotificationsIcon /></Badge>} />
          <BottomNavigationAction icon={<PersonIcon />} />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}