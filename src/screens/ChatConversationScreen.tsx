import { useState, useRef, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SendIcon from "@mui/icons-material/Send";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import FavoriteIcon from "@mui/icons-material/Favorite";

const otherUser = {
  username: "sakura_lifestyle",
  avatar: "https://picsum.photos/seed/u1/80/80",
  online: true,
};

const initialMessages = [
  { id: "m1", sender: "other", text: "Hey! I saw your post about that matcha cafe in Shibuya 🍵", timestamp: "10:23 AM", type: "text" },
  { id: "m2", sender: "me", text: "Yes! It's called Matcha Stand Maruni, so good!", timestamp: "10:25 AM", type: "text" },
  { id: "m3", sender: "other", text: "Omg I've been wanting to go there for so long", timestamp: "10:25 AM", type: "text" },
  {
    id: "m4",
    sender: "me",
    type: "shared_post",
    postThumb: "https://picsum.photos/seed/post1/200/200",
    postTitle: "Best Matcha Spots in Tokyo 🍵✨",
    postCreator: "tokyo_eats",
    timestamp: "10:27 AM",
  },
  { id: "m5", sender: "other", text: "This list is amazing! Saving this right now", timestamp: "10:28 AM", type: "text" },
  { id: "m6", sender: "other", text: "Are you planning to go back this weekend?", timestamp: "10:29 AM", type: "text" },
  { id: "m7", sender: "me", text: "Maybe Sunday! Want to come?", timestamp: "10:30 AM", type: "text" },
  { id: "m8", sender: "other", text: "YES absolutely 🙌 Let me know the time!", timestamp: "10:31 AM", type: "text" },
  { id: "m9", sender: "me", text: "I was thinking around 2pm?", timestamp: "10:45 AM", type: "text" },
  { id: "m10", sender: "other", text: "Perfect! Can't wait 😍", timestamp: "10:46 AM", type: "text" },
];

export default function ChatConversationScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg = {
      id: `m${Date.now()}`,
      sender: "me",
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type: "text",
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#0f0f0f" }}>
      {/* Top App Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 1.5,
          pb: 1,
          bgcolor: "#161616",
          borderBottom: "1px solid",
          borderColor: alpha("#fff", 0.08),
          gap: 1,
        }}
      >
        <IconButton onClick={() => navigate("NotificationsScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Avatar
          src={otherUser.avatar}
          sx={{ width: 36, height: 36, cursor: "pointer" }}
          onClick={() => navigate("ProfileScreen")}
        />
        <Box sx={{ flex: 1, cursor: "pointer" }} onClick={() => navigate("ProfileScreen")}>
          <Typography sx={{ fontWeight: 700, color: "#fff", fontSize: 15, lineHeight: 1.2, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            {otherUser.username}
          </Typography>
          <Typography sx={{ color: "#4caf50", fontSize: 11, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            {otherUser.online ? "Online" : "Offline"}
          </Typography>
        </Box>
        <IconButton
          onClick={(e) => setMenuAnchor(e.currentTarget)}
          sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}
        >
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Context Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        PaperProps={{ sx: { bgcolor: "#2a2a2a", color: "#fff" } }}
      >
        <MenuItem onClick={() => { setMenuAnchor(null); navigate("NotificationsScreen"); }} sx={{ fontSize: 14 }}>
          Mute notifications
        </MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); navigate("ProfileScreen"); }} sx={{ fontSize: 14 }}>
          View profile
        </MenuItem>
        <Divider sx={{ borderColor: alpha("#fff", 0.1) }} />
        <MenuItem onClick={() => { setMenuAnchor(null); navigate("NotificationsScreen"); }} sx={{ fontSize: 14, color: "#ff6b6b" }}>
          Block user
        </MenuItem>
        <MenuItem onClick={() => { setMenuAnchor(null); navigate("NotificationsScreen"); }} sx={{ fontSize: 14, color: "#ff6b6b" }}>
          Delete conversation
        </MenuItem>
      </Menu>

      {/* Messages */}
      <Box sx={{ flex: 1, overflowY: "auto", px: 2, py: 1.5 }}>
        {/* Date separator */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Divider sx={{ flex: 1, borderColor: alpha("#fff", 0.1) }} />
          <Typography sx={{ color: "#666", fontSize: 11, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>Today</Typography>
          <Divider sx={{ flex: 1, borderColor: alpha("#fff", 0.1) }} />
        </Box>

        {messages.map((msg) => {
          const isMe = msg.sender === "me";
          return (
            <Box
              key={msg.id}
              sx={{
                display: "flex",
                flexDirection: isMe ? "row-reverse" : "row",
                alignItems: "flex-end",
                gap: 1,
                mb: 1,
              }}
            >
              {!isMe && (
                <Avatar
                  src={otherUser.avatar}
                  sx={{ width: 28, height: 28, flexShrink: 0, cursor: "pointer" }}
                  onClick={() => navigate("ProfileScreen")}
                />
              )}

              {msg.type === "shared_post" ? (
                <Box
                  onClick={() => navigate("PostDetailScreen")}
                  sx={{
                    maxWidth: "70%",
                    bgcolor: isMe ? "#ff4b8b" : alpha("#fff", 0.1),
                    borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                >
                  <Box
                    component="img"
                    src={msg.postThumb}
                    sx={{ width: "100%", height: 140, objectFit: "cover", display: "block" }}
                  />
                  <Box sx={{ p: 1.5 }}>
                    <Typography sx={{ color: "#fff", fontSize: 13, fontWeight: 600, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                      {msg.postTitle}
                    </Typography>
                    <Typography sx={{ color: alpha("#fff", 0.7), fontSize: 11, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                      @{msg.postCreator}
                    </Typography>
                  </Box>
                  <Typography sx={{ color: alpha("#fff", 0.5), fontSize: 10, textAlign: "right", px: 1.5, pb: 1, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                    {msg.timestamp}
                  </Typography>
                </Box>
              ) : (
                <Box
                  sx={{
                    maxWidth: "75%",
                    bgcolor: isMe ? "#ff4b8b" : alpha("#fff", 0.1),
                    borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    px: 1.5,
                    py: 1,
                  }}
                >
                  <Typography sx={{ color: "#fff", fontSize: 14, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", lineHeight: 1.4 }}>
                    {msg.text}
                  </Typography>
                  <Typography sx={{ color: alpha("#fff", 0.5), fontSize: 10, textAlign: isMe ? "right" : "left", mt: 0.25, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                    {msg.timestamp}
                  </Typography>
                </Box>
              )}
            </Box>
          );
        })}
        <div ref={messagesEndRef} />
      </Box>

      {/* Input Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 1.5,
          py: 1,
          bgcolor: "#161616",
          borderTop: "1px solid",
          borderColor: alpha("#fff", 0.08),
        }}
      >
        <IconButton sx={{ color: "#ff4b8b", minWidth: 44, minHeight: 44 }}>
          <AddCircleIcon />
        </IconButton>
        <TextField
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Send a message"
          multiline
          maxRows={4}
          variant="outlined"
          size="small"
          sx={{
            flex: 1,
            "& .MuiOutlinedInput-root": {
              bgcolor: alpha("#fff", 0.07),
              borderRadius: 3,
              color: "#fff",
              fontSize: 14,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              "& fieldset": { border: "none" },
            },
            "& .MuiInputBase-input::placeholder": { color: "#666" },
          }}
        />
        <IconButton
          onClick={handleSend}
          disabled={!inputText.trim()}
          sx={{
            minWidth: 44,
            minHeight: 44,
            bgcolor: inputText.trim() ? "#ff4b8b" : "transparent",
            color: inputText.trim() ? "#fff" : "#666",
            "&:hover": { bgcolor: inputText.trim() ? "#e0336e" : "transparent" },
            borderRadius: "50%",
            transition: "all 0.2s",
          }}
        >
          <SendIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}