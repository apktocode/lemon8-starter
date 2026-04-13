import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import { alpha } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const recentContacts = [
  { id: "c1", username: "sakura_lifestyle", avatar: "https://picsum.photos/seed/u1/80/80" },
  { id: "c2", username: "travel.with.mia", avatar: "https://picsum.photos/seed/u2/80/80" },
  { id: "c3", username: "foodie_adventures", avatar: "https://picsum.photos/seed/u4/80/80" },
  { id: "c4", username: "cozy.corners", avatar: "https://picsum.photos/seed/n4/80/80" },
];

const suggestedContacts = [
  { id: "s1", username: "pink.aesthetic", avatar: "https://picsum.photos/seed/n1/80/80" },
  { id: "s2", username: "sunflower_vibes", avatar: "https://picsum.photos/seed/n2/80/80" },
  { id: "s3", username: "wanderlust_kiki", avatar: "https://picsum.photos/seed/n3/80/80" },
  { id: "s4", username: "minimal.luxe", avatar: "https://picsum.photos/seed/n5/80/80" },
  { id: "s5", username: "cafe_hopper", avatar: "https://picsum.photos/seed/n6/80/80" },
  { id: "s6", username: "aesthetic_daily", avatar: "https://picsum.photos/seed/u3/80/80" },
];

const sharedPost = {
  thumb: "https://picsum.photos/seed/post1/300/200",
  title: "My Tokyo Cafe Guide 🍵",
};

export default function ShareViaDMScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const allContacts = [...recentContacts, ...suggestedContacts];

  const filteredSuggested = searchQuery
    ? allContacts.filter((c) => c.username.toLowerCase().includes(searchQuery.toLowerCase()))
    : suggestedContacts;

  const filteredRecent = searchQuery ? [] : recentContacts;

  const handleSend = () => {
    navigate("NotificationsScreen");
  };

  const UserRow = ({ user }: { user: (typeof suggestedContacts)[0] }) => {
    const isSelected = selected.includes(user.id);
    return (
      <ListItem
        onClick={() => toggleSelect(user.id)}
        sx={{
          cursor: "pointer",
          px: 2,
          py: 1,
          "&:hover": { bgcolor: alpha("#fff", 0.04) },
          minHeight: 56,
        }}
      >
        <Box sx={{ position: "relative", mr: 1.5, flexShrink: 0 }}>
          <Avatar src={user.avatar} sx={{ width: 44, height: 44 }} />
          {isSelected && (
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                bgcolor: alpha("#ff4b8b", 0.6),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckCircleIcon sx={{ color: "#fff", fontSize: 22 }} />
            </Box>
          )}
        </Box>
        <Typography
          sx={{
            color: "#fff",
            fontWeight: isSelected ? 700 : 400,
            fontSize: 14,
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            flex: 1,
          }}
        >
          {user.username}
        </Typography>
        {isSelected && (
          <CheckCircleIcon sx={{ color: "#ff4b8b", fontSize: 20 }} />
        )}
      </ListItem>
    );
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100dvh", bgcolor: "#0f0f0f" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 1,
          pt: 1.5,
          pb: 1,
          borderBottom: "1px solid",
          borderColor: alpha("#fff", 0.08),
        }}
      >
        <Typography sx={{ flex: 1, fontWeight: 700, color: "#fff", fontSize: 18, ml: 1.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          Send to
        </Typography>
        <IconButton onClick={() => navigate("PostDetailScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Shared Post Preview */}
      <Box
        sx={{
          mx: 2,
          mt: 1.5,
          p: 1.5,
          bgcolor: alpha("#fff", 0.06),
          borderRadius: 2,
          display: "flex",
          gap: 1.5,
          alignItems: "center",
        }}
      >
        <Box
          component="img"
          src={sharedPost.thumb}
          sx={{ width: 56, height: 40, borderRadius: 1, objectFit: "cover", flexShrink: 0 }}
        />
        <Typography sx={{ color: "#ccc", fontSize: 13, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif", lineHeight: 1.4 }}>
          {sharedPost.title}
        </Typography>
      </Box>

      {/* Search */}
      <Box sx={{ px: 2, mt: 1.5 }}>
        <TextField
          fullWidth
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search..."
          size="small"
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: "#666", mr: 0.5, fontSize: 20 }} />,
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              bgcolor: alpha("#fff", 0.08),
              borderRadius: 3,
              color: "#fff",
              fontSize: 14,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              "& fieldset": { border: "none" },
            },
            "& .MuiInputBase-input::placeholder": { color: "#666" },
          }}
        />
      </Box>

      {/* User List */}
      <Box sx={{ flex: 1, overflowY: "auto", mt: 1 }}>
        {!searchQuery && (
          <>
            {/* Recent Section */}
            <Typography
              sx={{
                px: 2,
                pt: 1,
                pb: 0.5,
                color: "#666",
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 0.5,
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              }}
            >
              Recent
            </Typography>
            {/* Horizontal scroll for recent */}
            <Box sx={{ overflowX: "auto", pb: 1 }}>
              <Box sx={{ display: "flex", gap: 2, px: 2, width: "max-content" }}>
                {filteredRecent.map((user) => {
                  const isSelected = selected.includes(user.id);
                  return (
                    <Box
                      key={user.id}
                      onClick={() => toggleSelect(user.id)}
                      sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5, cursor: "pointer", minWidth: 60 }}
                    >
                      <Box sx={{ position: "relative" }}>
                        <Avatar
                          src={user.avatar}
                          sx={{
                            width: 52,
                            height: 52,
                            border: isSelected ? "2px solid #ff4b8b" : "2px solid transparent",
                          }}
                        />
                        {isSelected && (
                          <Box
                            sx={{
                              position: "absolute",
                              inset: 0,
                              borderRadius: "50%",
                              bgcolor: alpha("#ff4b8b", 0.5),
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <CheckCircleIcon sx={{ color: "#fff", fontSize: 20 }} />
                          </Box>
                        )}
                      </Box>
                      <Typography
                        sx={{
                          color: isSelected ? "#ff4b8b" : "#ccc",
                          fontSize: 11,
                          fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                          maxWidth: 60,
                          textAlign: "center",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {user.username}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>

            <Divider sx={{ borderColor: alpha("#fff", 0.06), my: 1 }} />

            <Typography
              sx={{
                px: 2,
                pt: 0.5,
                pb: 0.5,
                color: "#666",
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 0.5,
                fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              }}
            >
              Suggested
            </Typography>
          </>
        )}

        <List disablePadding>
          {(searchQuery ? filteredSuggested : filteredRecent.concat(suggestedContacts)).filter(
            (v, i, arr) => searchQuery ? true : arr.indexOf(v) === i
          ).map((user) =>
            searchQuery ? <UserRow key={user.id} user={user} /> : null
          )}
          {!searchQuery && filteredSuggested.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </List>
      </Box>

      {/* Message Input */}
      <Box sx={{ px: 2, py: 1.5, borderTop: "1px solid", borderColor: alpha("#fff", 0.08) }}>
        <TextField
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a message..."
          size="small"
          sx={{
            mb: 1.5,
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
        <Button
          fullWidth
          variant="contained"
          disabled={selected.length === 0}
          onClick={handleSend}
          sx={{
            bgcolor: "#ff4b8b",
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            textTransform: "none",
            borderRadius: 3,
            py: 1.25,
            "&:hover": { bgcolor: "#e0336e" },
            "&.Mui-disabled": { bgcolor: alpha("#ff4b8b", 0.3), color: alpha("#fff", 0.4) },
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          {selected.length > 0 ? `Send to ${selected.length} ${selected.length === 1 ? "person" : "people"}` : "Send"}
        </Button>
      </Box>
    </Box>
  );
}