import { useState, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Divider from "@mui/material/Divider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TagIcon from "@mui/icons-material/Tag";
import LockIcon from "@mui/icons-material/Lock";
import PublicIcon from "@mui/icons-material/Public";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

const SUGGESTED_TAGS = ["fashion", "ootd", "style", "beauty", "skincare", "food", "travel", "home", "fitness", "lifestyle"];
const CATEGORIES = ["Fashion", "Beauty", "Food", "Travel", "Home", "Fitness", "Books", "Pets", "Tech", "Art"];

export default function CreatePostScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [images, setImages] = useState<string[]>([
    "https://picsum.photos/400/400?random=51",
  ]);
  const [tagInput, setTagInput] = useState("");

  const addTag = (tag: string) => {
    const clean = tag.replace(/^#/, "").trim().toLowerCase();
    if (clean && !selectedTags.includes(clean) && selectedTags.length < 10) {
      setSelectedTags((prev) => [...prev, clean]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setSelectedTags((prev) => prev.filter((t) => t !== tag));
  };

  const removeImage = (idx: number) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handlePost = () => {
    navigate("HomeScreen");
  };

  return (
    <Box sx={{ bgcolor: "#0D0D0D", minHeight: "100dvh", pb: 4 }}>
      {/* Top App Bar */}
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: "#0D0D0D", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Toolbar sx={{ justifyContent: "space-between", minHeight: 56 }}>
          <IconButton onClick={() => navigate("HomeScreen")} sx={{ color: "rgba(255,255,255,0.8)" }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, color: "#fff", fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}
          >
            New Post
          </Typography>
          <Button
            variant="contained"
            size="small"
            onClick={handlePost}
            disabled={images.length === 0 || !title}
            sx={{
              bgcolor: "#FFE135",
              color: "#000",
              borderRadius: 2,
              fontWeight: 700,
              textTransform: "none",
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              px: 2,
              "&.Mui-disabled": { bgcolor: "rgba(255,225,53,0.3)", color: "rgba(0,0,0,0.5)" },
              "&:hover": { bgcolor: "#FFC300" },
            }}
          >
            Post
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ px: 2, pt: 2 }}>
        {/* Image Picker Row */}
        <Box sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 1, mb: 2 }}>
          {images.map((img, idx) => (
            <Box
              key={idx}
              sx={{
                position: "relative",
                flexShrink: 0,
                width: 100,
                height: 100,
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src={img}
                alt="post"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <IconButton
                size="small"
                onClick={() => removeImage(idx)}
                sx={{
                  position: "absolute",
                  top: 2,
                  right: 2,
                  bgcolor: "rgba(0,0,0,0.6)",
                  color: "#fff",
                  p: 0.25,
                  "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                }}
              >
                <CloseIcon sx={{ fontSize: 14 }} />
              </IconButton>
              {idx === 0 && (
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 4,
                    left: 4,
                    bgcolor: "rgba(0,0,0,0.6)",
                    borderRadius: 1,
                    px: 0.75,
                    py: 0.25,
                  }}
                >
                  <Typography variant="caption" sx={{ color: "#fff", fontSize: 9 }}>Cover</Typography>
                </Box>
              )}
            </Box>
          ))}

          {/* Add More Images */}
          <Box
            onClick={() => {
              const next = `https://picsum.photos/400/400?random=${52 + images.length}`;
              setImages((prev) => [...prev, next]);
            }}
            sx={{
              flexShrink: 0,
              width: 100,
              height: 100,
              borderRadius: 2,
              border: "2px dashed rgba(255,255,255,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              "&:hover": { borderColor: "#FFE135", bgcolor: "rgba(255,225,53,0.05)" },
            }}
          >
            <AddPhotoAlternateIcon sx={{ color: "rgba(255,255,255,0.4)", fontSize: 28 }} />
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", fontSize: 10, mt: 0.5 }}>
              Add photo
            </Typography>
          </Box>
        </Box>

        {/* Title Input */}
        <TextField
          fullWidth
          placeholder="Add a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          variant="standard"
          inputProps={{ maxLength: 80 }}
          sx={{
            mb: 1.5,
            "& .MuiInput-root": { color: "#fff", fontSize: 18, fontWeight: 700, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" },
            "& .MuiInput-underline:before": { borderColor: "rgba(255,255,255,0.15)" },
            "& .MuiInput-underline:after": { borderColor: "#FFE135" },
            "& input::placeholder": { color: "rgba(255,255,255,0.3)" },
          }}
        />
        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)", display: "block", textAlign: "right", mt: -1, mb: 1.5 }}>
          {title.length}/80
        </Typography>

        {/* Caption Input */}
        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder="Share what this post is about..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          variant="outlined"
          inputProps={{ maxLength: 2200 }}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              bgcolor: "#1a1a1a",
              color: "#fff",
              borderRadius: 2,
              fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
              "& fieldset": { borderColor: "rgba(255,255,255,0.1)" },
              "&:hover fieldset": { borderColor: "rgba(255,255,255,0.25)" },
              "&.Mui-focused fieldset": { borderColor: "#FFE135" },
            },
            "& textarea::placeholder": { color: "rgba(255,255,255,0.35)" },
          }}
        />

        {/* Hashtags */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <TagIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 18 }} />
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", fontWeight: 600, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
              Add hashtags
            </Typography>
          </Box>

          {selectedTags.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 1 }}>
              {selectedTags.map((tag) => (
                <Chip
                  key={tag}
                  label={`#${tag}`}
                  onDelete={() => removeTag(tag)}
                  size="small"
                  sx={{
                    bgcolor: "rgba(255,225,53,0.15)",
                    color: "#FFE135",
                    "& .MuiChip-deleteIcon": { color: "#FFE135" },
                    fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                  }}
                />
              ))}
            </Box>
          )}

          <TextField
            fullWidth
            size="small"
            placeholder="Type a hashtag..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                addTag(tagInput);
              }
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "#1a1a1a",
                color: "#fff",
                borderRadius: 2,
                "& fieldset": { borderColor: "rgba(255,255,255,0.1)" },
                "&.Mui-focused fieldset": { borderColor: "#FFE135" },
              },
              "& input::placeholder": { color: "rgba(255,255,255,0.35)" },
              mb: 1,
            }}
          />

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {SUGGESTED_TAGS.filter((t) => !selectedTags.includes(t)).slice(0, 6).map((tag) => (
              <Chip
                key={tag}
                label={`#${tag}`}
                size="small"
                onClick={() => addTag(tag)}
                variant="outlined"
                sx={{
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 11,
                  cursor: "pointer",
                  "&:hover": { borderColor: "#FFE135", color: "#FFE135" },
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                }}
              />
            ))}
          </Box>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 2 }} />

        {/* Category */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", fontWeight: 600, mb: 1, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Category
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
            {CATEGORIES.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                size="small"
                onClick={() => setSelectedCategory(selectedCategory === cat ? "" : cat)}
                sx={{
                  bgcolor: selectedCategory === cat ? "#FFE135" : "rgba(255,255,255,0.08)",
                  color: selectedCategory === cat ? "#000" : "rgba(255,255,255,0.7)",
                  fontWeight: selectedCategory === cat ? 700 : 400,
                  cursor: "pointer",
                  fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
                }}
              />
            ))}
          </Box>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 2 }} />

        {/* Location */}
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1.5, cursor: "pointer", mb: 1 }}
          onClick={() => {}}
        >
          <LocationOnIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 20 }} />
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", flex: 1, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            Add location
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)" }}>›</Typography>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 2 }} />

        {/* Visibility */}
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1.5, cursor: "pointer" }}
          onClick={() => setIsPublic(!isPublic)}
        >
          {isPublic ? (
            <PublicIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 20 }} />
          ) : (
            <LockIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: 20 }} />
          )}
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", flex: 1, fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" }}>
            {isPublic ? "Public" : "Private"}
          </Typography>
          <Typography variant="caption" sx={{ color: "#FFE135" }}>Change</Typography>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 3 }} />

        {/* Post Button (bottom) */}
        <Button
          variant="contained"
          fullWidth
          onClick={handlePost}
          disabled={images.length === 0 || !title}
          sx={{
            bgcolor: "#FFE135",
            color: "#000",
            borderRadius: 3,
            py: 1.75,
            fontWeight: 700,
            fontSize: 16,
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
            "&.Mui-disabled": { bgcolor: "rgba(255,225,53,0.3)", color: "rgba(0,0,0,0.5)" },
            "&:hover": { bgcolor: "#FFC300" },
          }}
        >
          Share Post
        </Button>

        <Button
          variant="text"
          fullWidth
          onClick={() => navigate("HomeScreen")}
          sx={{
            color: "rgba(255,255,255,0.4)",
            mt: 1,
            textTransform: "none",
            fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
          }}
        >
          Cancel
        </Button>
      </Box>
    </Box>
  );
}