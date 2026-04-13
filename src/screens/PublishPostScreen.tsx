import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Switch from "@mui/material/Switch";
import Divider from "@mui/material/Divider";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Paper from "@mui/material/Paper";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TagIcon from "@mui/icons-material/Tag";
import SettingsIcon from "@mui/icons-material/Settings";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import PublicIcon from "@mui/icons-material/Public";
import CommentIcon from "@mui/icons-material/Comment";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import ShareIcon from "@mui/icons-material/Share";

const postImages = [
  "https://picsum.photos/80/80?random=30",
  "https://picsum.photos/80/80?random=31",
  "https://picsum.photos/80/80?random=32",
];

const suggestedHashtags = [
  { tag: "lifestyle", count: "2.4M" },
  { tag: "aesthetic", count: "1.8M" },
  { tag: "dailylife", count: "3.1M" },
  { tag: "foodie", count: "5.2M" },
  { tag: "travel", count: "8.9M" },
  { tag: "beauty", count: "4.3M" },
  { tag: "fashion", count: "6.7M" },
  { tag: "selfcare", count: "1.2M" },
];

const nearbyLocations = [
  { name: "Soho House", address: "40 Greek St, London", distance: "0.2 mi" },
  { name: "The Coffee Bar", address: "12 Dean St, London", distance: "0.3 mi" },
  { name: "Liberty London", address: "Regent St, London", distance: "0.5 mi" },
  { name: "Carnaby Street", address: "Carnaby St, London", distance: "0.6 mi" },
  { name: "Covent Garden", address: "Covent Garden, London", distance: "0.9 mi" },
];

export default function PublishPostScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>(["lifestyle", "aesthetic"]);
  const [selectedLocation, setSelectedLocation] = useState("Soho House");
  const [hashtagDialogOpen, setHashtagDialogOpen] = useState(false);
  const [locationDialogOpen, setLocationDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [successOverlay, setSuccessOverlay] = useState(false);
  const [tagSearch, setTagSearch] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [allowComments, setAllowComments] = useState(true);
  const [saveToDevice, setSaveToDevice] = useState(false);
  const [visibility, setVisibility] = useState("Everyone");

  const handlePublish = () => {
    setSuccessOverlay(true);
  };

  const filteredTags = suggestedHashtags.filter((h) =>
    h.tag.toLowerCase().includes(tagSearch.toLowerCase())
  );

  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", bgcolor: "#121212" }}>
      {/* Top Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          py: 0.5,
          bgcolor: "#1a1a1a",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          minHeight: 56,
        }}
      >
        <IconButton onClick={() => navigate("CreatePostScreen")} sx={{ color: "white", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "white", fontWeight: 600, fontSize: 16 }}>New Post</Typography>
        <Button
          variant="contained"
          onClick={handlePublish}
          sx={{ bgcolor: "#FFE047", color: "#000", fontWeight: 700, borderRadius: 99, px: 2.5 }}
        >
          Post
        </Button>
      </Box>

      {/* Scrollable Form */}
      <Box sx={{ flex: 1, overflow: "auto" }}>
        {/* Content Preview */}
        <Box sx={{ p: 2, display: "flex", gap: 1.5, alignItems: "flex-start" }}>
          <Box sx={{ display: "flex", gap: 0.75, overflowX: "auto", "&::-webkit-scrollbar": { display: "none" } }}>
            {postImages.map((src, i) => (
              <Box
                key={i}
                component="img"
                src={src}
                onClick={() => navigate("CreatePostScreen")}
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: 1.5,
                  objectFit: "cover",
                  flexShrink: 0,
                  cursor: "pointer",
                  border: i === 0 ? "2px solid #FFE047" : "2px solid transparent",
                }}
              />
            ))}
            <Box
              onClick={() => navigate("CreatePostScreen")}
              sx={{
                width: 72,
                height: 72,
                borderRadius: 1.5,
                bgcolor: "rgba(255,255,255,0.05)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                cursor: "pointer",
                border: "1px dashed rgba(255,255,255,0.2)",
              }}
            >
              <AddIcon sx={{ color: "rgba(255,255,255,0.4)" }} />
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />

        {/* Title Input */}
        <Box sx={{ px: 2, py: 1.5 }}>
          <TextField
            fullWidth
            variant="standard"
            placeholder="Add a catchy title..."
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, 100))}
            inputProps={{ maxLength: 100 }}
            sx={{
              "& .MuiInputBase-input": { color: "white", fontSize: 18, fontWeight: 600 },
              "& .MuiInputBase-input::placeholder": { color: "rgba(255,255,255,0.3)" },
              "& .MuiInput-underline:before": { borderBottomColor: "transparent" },
              "& .MuiInput-underline:after": { borderBottomColor: "#FFE047" },
            }}
          />
          <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: 12, textAlign: "right", mt: 0.5 }}>
            {title.length}/100
          </Typography>
        </Box>

        {/* Body Input */}
        <Box sx={{ px: 2, pb: 1.5 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            variant="standard"
            placeholder="Share your thoughts, tips, and story..."
            value={body}
            onChange={(e) => setBody(e.target.value.slice(0, 2000))}
            sx={{
              "& .MuiInputBase-input": { color: "white", fontSize: 15 },
              "& .MuiInputBase-input::placeholder": { color: "rgba(255,255,255,0.3)" },
              "& .MuiInput-underline:before": { borderBottomColor: "rgba(255,255,255,0.1)" },
              "& .MuiInput-underline:after": { borderBottomColor: "#FFE047" },
            }}
          />
          <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: 12, textAlign: "right", mt: 0.5 }}>
            {body.length}/2000
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />

        {/* Hashtags */}
        <Box
          onClick={() => setHashtagDialogOpen(true)}
          sx={{
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "flex-start",
            gap: 1,
            cursor: "pointer",
            "&:hover": { bgcolor: "rgba(255,255,255,0.02)" },
          }}
        >
          <TagIcon sx={{ color: "#FFE047", mt: 0.25, fontSize: 20 }} />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14, mb: 0.75 }}>Add Hashtags</Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
              {selectedTags.map((tag) => (
                <Chip
                  key={tag}
                  label={`#${tag}`}
                  size="small"
                  sx={{ bgcolor: "rgba(255,224,71,0.15)", color: "#FFE047", fontSize: 12, height: 26 }}
                />
              ))}
              <Chip
                label="+ Add"
                size="small"
                sx={{ bgcolor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)", fontSize: 12, height: 26 }}
              />
            </Box>
          </Box>
          <ChevronRightIcon sx={{ color: "rgba(255,255,255,0.3)", mt: 0.25 }} />
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />

        {/* Location */}
        <Box
          onClick={() => setLocationDialogOpen(true)}
          sx={{
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1,
            cursor: "pointer",
            "&:hover": { bgcolor: "rgba(255,255,255,0.02)" },
          }}
        >
          <LocationOnIcon sx={{ color: "#FFE047", fontSize: 20 }} />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
              {selectedLocation ? selectedLocation : "Add location"}
            </Typography>
            {selectedLocation && (
              <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>About 0.2 mi away</Typography>
            )}
          </Box>
          <ChevronRightIcon sx={{ color: "rgba(255,255,255,0.3)" }} />
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />

        {/* Settings */}
        <Box
          onClick={() => setSettingsDialogOpen(true)}
          sx={{
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1,
            cursor: "pointer",
            "&:hover": { bgcolor: "rgba(255,255,255,0.02)" },
          }}
        >
          <SettingsIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 20 }} />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>Post Settings</Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>
              {visibility} · Comments {allowComments ? "on" : "off"}
            </Typography>
          </Box>
          <ChevronRightIcon sx={{ color: "rgba(255,255,255,0.3)" }} />
        </Box>

        <Box sx={{ height: 32 }} />
      </Box>

      {/* Hashtag Dialog */}
      <Dialog
        open={hashtagDialogOpen}
        onClose={() => setHashtagDialogOpen(false)}
        fullWidth
        PaperProps={{ sx: { bgcolor: "#1a1a1a", borderRadius: 2, mx: 1 } }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography sx={{ color: "white", fontWeight: 600 }}>Add Hashtags</Typography>
            <IconButton onClick={() => setHashtagDialogOpen(false)} sx={{ color: "white" }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1 }}>
            {selectedTags.map((tag) => (
              <Chip
                key={tag}
                label={`#${tag}`}
                size="small"
                onDelete={() => setSelectedTags(selectedTags.filter((t) => t !== tag))}
                sx={{ bgcolor: "rgba(255,224,71,0.15)", color: "#FFE047", fontSize: 12 }}
              />
            ))}
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pt: 0 }}>
          <Paper sx={{ display: "flex", alignItems: "center", bgcolor: "rgba(255,255,255,0.07)", borderRadius: 1, px: 1.5, mb: 2 }}>
            <SearchIcon sx={{ color: "rgba(255,255,255,0.4)", mr: 1, fontSize: 20 }} />
            <Box
              component="input"
              placeholder="Search hashtags..."
              value={tagSearch}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTagSearch(e.target.value)}
              sx={{ flex: 1, bgcolor: "transparent", border: "none", color: "white", fontSize: 14, outline: "none", py: 1 }}
            />
          </Paper>
          <List disablePadding>
            {filteredTags.map((h) => (
              <ListItem
                key={h.tag}
                onClick={() => {
                  if (!selectedTags.includes(h.tag)) {
                    setSelectedTags([...selectedTags, h.tag]);
                  }
                }}
                sx={{
                  cursor: "pointer",
                  borderRadius: 1,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
                  display: "flex",
                  justifyContent: "space-between",
                  py: 1.25,
                }}
              >
                <Typography sx={{ color: "white", fontSize: 15 }}>#{h.tag}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{h.count} posts</Typography>
                  {selectedTags.includes(h.tag) && (
                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#FFE047" }} />
                  )}
                </Box>
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            fullWidth
            variant="contained"
            onClick={() => setHashtagDialogOpen(false)}
            sx={{ bgcolor: "#FFE047", color: "#000", fontWeight: 700, borderRadius: 99 }}
          >
            Done
          </Button>
        </DialogActions>
      </Dialog>

      {/* Location Dialog */}
      <Dialog
        open={locationDialogOpen}
        onClose={() => setLocationDialogOpen(false)}
        fullWidth
        PaperProps={{ sx: { bgcolor: "#1a1a1a", borderRadius: 2, mx: 1 } }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography sx={{ color: "white", fontWeight: 600 }}>Add Location</Typography>
            <IconButton onClick={() => setLocationDialogOpen(false)} sx={{ color: "white" }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pt: 0 }}>
          <Paper sx={{ display: "flex", alignItems: "center", bgcolor: "rgba(255,255,255,0.07)", borderRadius: 1, px: 1.5, mb: 1 }}>
            <SearchIcon sx={{ color: "rgba(255,255,255,0.4)", mr: 1, fontSize: 20 }} />
            <Box
              component="input"
              placeholder="Search locations..."
              value={locationSearch}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocationSearch(e.target.value)}
              sx={{ flex: 1, bgcolor: "transparent", border: "none", color: "white", fontSize: 14, outline: "none", py: 1 }}
            />
          </Paper>
          <ListItem
            onClick={() => {
              setSelectedLocation("");
              setLocationDialogOpen(false);
            }}
            sx={{ cursor: "pointer", borderRadius: 1, "&:hover": { bgcolor: "rgba(255,255,255,0.05)" }, py: 1.25 }}
          >
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Hide location</Typography>
          </ListItem>
          <List disablePadding>
            {nearbyLocations
              .filter(
                (l) =>
                  l.name.toLowerCase().includes(locationSearch.toLowerCase()) ||
                  l.address.toLowerCase().includes(locationSearch.toLowerCase())
              )
              .map((loc) => (
                <ListItem
                  key={loc.name}
                  onClick={() => {
                    setSelectedLocation(loc.name);
                    setLocationDialogOpen(false);
                  }}
                  sx={{
                    cursor: "pointer",
                    borderRadius: 1,
                    "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    py: 1.25,
                  }}
                >
                  <Typography sx={{ color: "white", fontSize: 14, fontWeight: 600 }}>{loc.name}</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>
                    {loc.address} · About {loc.distance}
                  </Typography>
                </ListItem>
              ))}
          </List>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog
        open={settingsDialogOpen}
        onClose={() => setSettingsDialogOpen(false)}
        fullWidth
        PaperProps={{ sx: { bgcolor: "#1a1a1a", borderRadius: 2, mx: 1 } }}
      >
        <DialogTitle>
          <Typography sx={{ color: "white", fontWeight: 600 }}>Post Settings</Typography>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <PublicIcon sx={{ color: "rgba(255,255,255,0.5)" }} />
              <Box>
                <Typography sx={{ color: "white", fontSize: 14 }}>Who can view</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{visibility}</Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 0.5 }}>
              {["Everyone", "Friends", "Only me"].map((v) => (
                <Button
                  key={v}
                  size="small"
                  onClick={() => setVisibility(v)}
                  sx={{
                    color: visibility === v ? "#000" : "rgba(255,255,255,0.5)",
                    bgcolor: visibility === v ? "#FFE047" : "rgba(255,255,255,0.08)",
                    fontSize: 11,
                    px: 1,
                    borderRadius: 99,
                    minWidth: 0,
                    textTransform: "none",
                  }}
                >
                  {v}
                </Button>
              ))}
            </Box>
          </Box>
          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <CommentIcon sx={{ color: "rgba(255,255,255,0.5)" }} />
              <Typography sx={{ color: "white", fontSize: 14 }}>Allow comments</Typography>
            </Box>
            <Switch
              checked={allowComments}
              onChange={(e) => setAllowComments(e.target.checked)}
              sx={{ "& .Mui-checked": { color: "#FFE047" }, "& .Mui-checked + .MuiSwitch-track": { bgcolor: "#FFE047" } }}
            />
          </Box>
          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <SaveAltIcon sx={{ color: "rgba(255,255,255,0.5)" }} />
              <Typography sx={{ color: "white", fontSize: 14 }}>Save to device</Typography>
            </Box>
            <Switch
              checked={saveToDevice}
              onChange={(e) => setSaveToDevice(e.target.checked)}
              sx={{ "& .Mui-checked": { color: "#FFE047" }, "& .Mui-checked + .MuiSwitch-track": { bgcolor: "#FFE047" } }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            fullWidth
            variant="contained"
            onClick={() => setSettingsDialogOpen(false)}
            sx={{ bgcolor: "#FFE047", color: "#000", fontWeight: 700, borderRadius: 99 }}
          >
            Done
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Overlay */}
      {successOverlay && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.9)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            gap: 2,
          }}
        >
          <Typography sx={{ fontSize: 64 }}>🎉</Typography>
          <Typography sx={{ color: "white", fontSize: 22, fontWeight: 700 }}>Post Published!</Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 14, textAlign: "center", px: 4 }}>
            Your post is now live. Share it with your friends!
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5, mt: 1, flexWrap: "wrap", justifyContent: "center" }}>
            <Button
              startIcon={<ShareIcon />}
              variant="outlined"
              sx={{ borderColor: "rgba(255,255,255,0.3)", color: "white", borderRadius: 99, px: 2.5 }}
              onClick={() => navigate("HomeScreen")}
            >
              Share
            </Button>
            <Button
              variant="contained"
              onClick={() => navigate("HomeScreen")}
              sx={{ bgcolor: "#FFE047", color: "#000", fontWeight: 700, borderRadius: 99, px: 2.5 }}
            >
              View Feed
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
}