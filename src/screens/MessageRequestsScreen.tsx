import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PersonIcon from "@mui/icons-material/Person";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

const initialRequests = [
  {
    id: "r1",
    username: "hello.from.nowhere",
    avatar: "https://picsum.photos/seed/req1/80/80",
    messagePreview: "Hey! I loved your aesthetic, could we collaborate?",
    timestamp: "3h",
    expanded: false,
  },
  {
    id: "r2",
    username: "brand_collab_official",
    avatar: "https://picsum.photos/seed/req2/80/80",
    messagePreview: "Hi! We'd love to partner with you for our new product launch",
    timestamp: "1d",
    expanded: false,
  },
  {
    id: "r3",
    username: "new_creator_2024",
    avatar: "https://picsum.photos/seed/req3/80/80",
    messagePreview: "Your content is so inspiring! Just started my journey too",
    timestamp: "2d",
    expanded: false,
  },
  {
    id: "r4",
    username: "nomad_photographer",
    avatar: "https://picsum.photos/seed/req4/80/80",
    messagePreview: "I shot in the same cafe last month! Small world haha",
    timestamp: "3d",
    expanded: false,
  },
];

export default function MessageRequestsScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [requests, setRequests] = useState(initialRequests);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAccept = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    navigate("NotificationsScreen");
  };

  const handleDelete = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    setExpandedId(null);
  };

  const handleBlock = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    setExpandedId(null);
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
          bgcolor: "#0f0f0f",
          borderBottom: "1px solid",
          borderColor: alpha("#fff", 0.08),
        }}
      >
        <IconButton onClick={() => navigate("NotificationsScreen")} sx={{ color: "#fff", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ flex: 1, fontWeight: 700, color: "#fff", fontSize: 18, ml: 1, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
          Message Requests
        </Typography>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {/* Info Banner */}
        <Box
          sx={{
            mx: 2,
            mt: 2,
            mb: 1,
            p: 1.5,
            bgcolor: alpha("#4db6ff", 0.1),
            borderRadius: 2,
            border: "1px solid",
            borderColor: alpha("#4db6ff", 0.2),
            display: "flex",
            gap: 1,
            alignItems: "flex-start",
          }}
        >
          <InfoOutlinedIcon sx={{ color: "#4db6ff", fontSize: 18, mt: 0.2, flexShrink: 0 }} />
          <Typography sx={{ color: "#aac8e8", fontSize: 13, lineHeight: 1.5, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Messages from people you don't follow appear here. They won't move to your inbox unless you accept them.
          </Typography>
        </Box>

        {requests.length === 0 ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              pt: 8,
              pb: 4,
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                bgcolor: alpha("#fff", 0.05),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PersonIcon sx={{ color: "#555", fontSize: 40 }} />
            </Box>
            <Typography sx={{ color: "#888", fontSize: 16, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
              No message requests
            </Typography>
            <Typography sx={{ color: "#666", fontSize: 13, textAlign: "center", maxWidth: 240, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
              When someone you don't follow messages you, it will appear here.
            </Typography>
          </Box>
        ) : (
          <List disablePadding sx={{ mt: 1 }}>
            {requests.map((req, index) => (
              <Box key={req.id}>
                <ListItem
                  onClick={() => setExpandedId(expandedId === req.id ? null : req.id)}
                  sx={{
                    cursor: "pointer",
                    px: 2,
                    py: 1.5,
                    alignItems: "flex-start",
                    "&:hover": { bgcolor: alpha("#fff", 0.04) },
                    flexDirection: "column",
                  }}
                >
                  <Box sx={{ display: "flex", width: "100%", alignItems: "center", gap: 1.5 }}>
                    <Avatar
                      src={req.avatar}
                      sx={{ width: 48, height: 48, cursor: "pointer", flexShrink: 0 }}
                      onClick={(e) => { e.stopPropagation(); navigate("ProfileScreen"); }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography
                          sx={{ fontWeight: 700, color: "#fff", fontSize: 14, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
                          onClick={(e) => { e.stopPropagation(); navigate("ProfileScreen"); }}
                        >
                          {req.username}
                        </Typography>
                        <Chip
                          label="Stranger"
                          size="small"
                          sx={{
                            height: 16,
                            fontSize: 10,
                            bgcolor: alpha("#ff9800", 0.15),
                            color: "#ff9800",
                            "& .MuiChip-label": { px: 0.7 },
                          }}
                        />
                      </Box>
                      <Typography
                        sx={{
                          color: "#888",
                          fontSize: 13,
                          fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {req.messagePreview}
                      </Typography>
                    </Box>
                    <Typography sx={{ color: "#666", fontSize: 11, flexShrink: 0, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
                      {req.timestamp}
                    </Typography>
                  </Box>

                  {/* Expanded Actions */}
                  {expandedId === req.id && (
                    <Box
                      sx={{ display: "flex", gap: 1, mt: 1.5, ml: 7.5 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<CheckIcon />}
                        onClick={() => handleAccept(req.id)}
                        sx={{
                          bgcolor: "#ff4b8b",
                          color: "#fff",
                          fontSize: 12,
                          fontWeight: 600,
                          textTransform: "none",
                          borderRadius: 2,
                          "&:hover": { bgcolor: "#e0336e" },
                          fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                        }}
                      >
                        Accept
                      </Button>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<CloseIcon />}
                        onClick={() => handleDelete(req.id)}
                        sx={{
                          borderColor: alpha("#fff", 0.3),
                          color: "#ccc",
                          fontSize: 12,
                          fontWeight: 600,
                          textTransform: "none",
                          borderRadius: 2,
                          fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                        }}
                      >
                        Delete
                      </Button>
                      <Button
                        variant="text"
                        size="small"
                        onClick={() => handleBlock(req.id)}
                        sx={{
                          color: "#ff6b6b",
                          fontSize: 12,
                          fontWeight: 600,
                          textTransform: "none",
                          fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                        }}
                      >
                        Block
                      </Button>
                    </Box>
                  )}
                </ListItem>
                {index < requests.length - 1 && (
                  <Divider sx={{ borderColor: alpha("#fff", 0.05), ml: 9 }} />
                )}
              </Box>
            ))}
          </List>
        )}
      </Box>
    </Box>
  );
}