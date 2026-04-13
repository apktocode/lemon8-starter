import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Slider from "@mui/material/Slider";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import FilterIcon from "@mui/icons-material/AutoFixHigh";
import StickerIcon from "@mui/icons-material/EmojiEmotions";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import LabelIcon from "@mui/icons-material/Label";
import CropIcon from "@mui/icons-material/Crop";
import ContentCutIcon from "@mui/icons-material/ContentCut";
import TuneIcon from "@mui/icons-material/Tune";

const filters = [
  { name: "Original", preview: "none" },
  { name: "Lemon", preview: "#FFE047" },
  { name: "Rose", preview: "#FF6B8A" },
  { name: "Cool", preview: "#6BB5FF" },
  { name: "Warm", preview: "#FFA046" },
  { name: "Fade", preview: "#B0B0B0" },
  { name: "Vivid", preview: "#FF3B7A" },
  { name: "Noir", preview: "#333" },
];

const adjustments = [
  { name: "Brightness", value: 50 },
  { name: "Contrast", value: 50 },
  { name: "Saturation", value: 50 },
  { name: "Warmth", value: 50 },
  { name: "Highlights", value: 50 },
  { name: "Shadows", value: 50 },
  { name: "Sharpness", value: 50 },
  { name: "Vignette", value: 0 },
];

const stickers = [
  "🌸", "⭐", "💖", "🌈", "🍋", "🌊", "🦋", "🌙", "✨", "🎀", "🍓", "🌺",
  "💫", "🔥", "🌻", "🍭", "🎪", "💎", "🌴", "🎵",
];

const tools = [
  { icon: <AutoAwesomeIcon />, label: "Template" },
  { icon: <FilterIcon />, label: "Filter" },
  { icon: <StickerIcon />, label: "Sticker" },
  { icon: <TextFieldsIcon />, label: "Text" },
  { icon: <LabelIcon />, label: "Label" },
  { icon: <CropIcon />, label: "Crop" },
  { icon: <ContentCutIcon />, label: "Cut out" },
  { icon: <TuneIcon />, label: "Adjust" },
];

export default function PhotoEditorScreen({ navigate }: { navigate: (screen: string) => void }) {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState("Original");
  const [filterLevel, setFilterLevel] = useState(80);
  const [selectedAdjust, setSelectedAdjust] = useState("Brightness");
  const [adjValues, setAdjValues] = useState<Record<string, number>>(
    Object.fromEntries(adjustments.map((a) => [a.name, a.value]))
  );
  const [exitDialogOpen, setExitDialogOpen] = useState(false);
  const [addedStickers, setAddedStickers] = useState<string[]>([]);

  const handleBack = () => {
    if (activeTool) {
      setActiveTool(null);
    } else {
      setExitDialogOpen(true);
    }
  };

  const handleToolTap = (label: string) => {
    if (label === "Crop") {
      navigate("CreatePostScreen");
      return;
    }
    setActiveTool(activeTool === label ? null : label);
  };

  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column", bgcolor: "#0a0a0a" }}>
      {/* Top Bar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1,
          py: 0.5,
          bgcolor: "#111",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          minHeight: 56,
        }}
      >
        <IconButton onClick={handleBack} sx={{ color: "white", minWidth: 44, minHeight: 44 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ color: "white", fontWeight: 600, fontSize: 16 }}>
          {activeTool || "Edit Photo"}
        </Typography>
        <Button
          variant="contained"
          size="small"
          onClick={() => navigate("HomeScreen")}
          sx={{ bgcolor: "#FFE047", color: "#000", fontWeight: 700, borderRadius: 99, px: 2 }}
        >
          Next
        </Button>
      </Box>

      {/* Image Canvas */}
      <Box sx={{ flex: 1, position: "relative", overflow: "hidden", bgcolor: "#000" }}>
        <Box
          component="img"
          src="https://picsum.photos/400/500?random=30"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            filter:
              selectedFilter === "Noir"
                ? "grayscale(100%)"
                : selectedFilter === "Vivid"
                ? "saturate(200%)"
                : selectedFilter === "Fade"
                ? "opacity(0.7) brightness(1.2)"
                : selectedFilter === "Cool"
                ? "hue-rotate(200deg)"
                : "none",
          }}
        />
        {/* Stickers on canvas */}
        {addedStickers.map((sticker, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              top: `${20 + i * 15}%`,
              left: `${20 + i * 20}%`,
              fontSize: 36,
              cursor: "move",
              userSelect: "none",
            }}
          >
            {sticker}
          </Box>
        ))}
      </Box>

      {/* Tool Panels */}
      {activeTool === "Filter" && (
        <Box sx={{ bgcolor: "#111", pb: 1 }}>
          <Box sx={{ display: "flex", gap: 1.5, overflowX: "auto", px: 2, py: 1.5, "&::-webkit-scrollbar": { display: "none" } }}>
            {filters.map((f) => (
              <Box
                key={f.name}
                onClick={() => setSelectedFilter(f.name)}
                sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5, cursor: "pointer", flexShrink: 0 }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 1,
                    overflow: "hidden",
                    border: selectedFilter === f.name ? "2px solid #FFE047" : "2px solid transparent",
                    position: "relative",
                  }}
                >
                  <Box
                    component="img"
                    src="https://picsum.photos/56/56?random=30"
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  {f.name !== "Original" && (
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        bgcolor: f.preview,
                        opacity: 0.3,
                      }}
                    />
                  )}
                </Box>
                <Typography sx={{ color: selectedFilter === f.name ? "#FFE047" : "rgba(255,255,255,0.7)", fontSize: 10 }}>
                  {f.name}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ px: 3, pb: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
              <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 12 }}>Level</Typography>
              <Typography sx={{ color: "white", fontSize: 12 }}>{filterLevel}</Typography>
            </Box>
            <Slider
              value={filterLevel}
              onChange={(_, v) => setFilterLevel(v as number)}
              min={0}
              max={100}
              sx={{ color: "#FFE047", height: 3 }}
            />
          </Box>
        </Box>
      )}

      {activeTool === "Adjust" && (
        <Box sx={{ bgcolor: "#111", pb: 1 }}>
          <Box sx={{ display: "flex", gap: 1, overflowX: "auto", px: 2, py: 1, "&::-webkit-scrollbar": { display: "none" } }}>
            {adjustments.map((a) => (
              <Box
                key={a.name}
                onClick={() => setSelectedAdjust(a.name)}
                sx={{
                  flexShrink: 0,
                  px: 1.5,
                  py: 0.75,
                  borderRadius: 99,
                  bgcolor: selectedAdjust === a.name ? "#FFE047" : "rgba(255,255,255,0.1)",
                  cursor: "pointer",
                }}
              >
                <Typography sx={{ color: selectedAdjust === a.name ? "#000" : "white", fontSize: 12, fontWeight: 600 }}>
                  {a.name}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ px: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
              <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 12 }}>Intensity</Typography>
              <Typography sx={{ color: "white", fontSize: 12 }}>{adjValues[selectedAdjust]}</Typography>
            </Box>
            <Slider
              value={adjValues[selectedAdjust] || 50}
              onChange={(_, v) => setAdjValues({ ...adjValues, [selectedAdjust]: v as number })}
              min={0}
              max={100}
              sx={{ color: "#FFE047", height: 3 }}
            />
          </Box>
        </Box>
      )}

      {activeTool === "Sticker" && (
        <Box sx={{ bgcolor: "#111", maxHeight: 200, overflow: "auto" }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, p: 1.5 }}>
            {stickers.map((s, i) => (
              <Box
                key={i}
                onClick={() => {
                  setAddedStickers([...addedStickers, s]);
                  setActiveTool(null);
                }}
                sx={{
                  width: 48,
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  cursor: "pointer",
                  borderRadius: 1,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                }}
              >
                {s}
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {activeTool === "Text" && (
        <Box sx={{ bgcolor: "#111", p: 2 }}>
          <Box
            component="input"
            placeholder="Add text..."
            sx={{
              width: "100%",
              bgcolor: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 1,
              px: 2,
              py: 1.5,
              color: "white",
              fontSize: 16,
              outline: "none",
              mb: 1.5,
              boxSizing: "border-box",
            }}
          />
          <Box sx={{ display: "flex", gap: 1.5, overflowX: "auto", "&::-webkit-scrollbar": { display: "none" } }}>
            {["Default", "Bold", "Serif", "Mono", "Script", "Display"].map((font) => (
              <Box
                key={font}
                sx={{
                  flexShrink: 0,
                  px: 2,
                  py: 1,
                  borderRadius: 1,
                  bgcolor: "rgba(255,255,255,0.08)",
                  cursor: "pointer",
                  border: font === "Default" ? "1px solid #FFE047" : "1px solid transparent",
                }}
              >
                <Typography sx={{ color: "white", fontSize: 13 }}>{font}</Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ display: "flex", gap: 1, mt: 1.5 }}>
            {["#FFFFFF", "#FFE047", "#FF6B8A", "#6BB5FF", "#FFA046", "#333333", "#FF3B7A", "#4CAF50"].map((color) => (
              <Box
                key={color}
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  bgcolor: color,
                  cursor: "pointer",
                  border: "2px solid rgba(255,255,255,0.2)",
                  flexShrink: 0,
                }}
              />
            ))}
          </Box>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setActiveTool(null)}
            sx={{ mt: 1.5, bgcolor: "#FFE047", color: "#000", fontWeight: 700, borderRadius: 99 }}
          >
            Add Text
          </Button>
        </Box>
      )}

      {/* Bottom Toolbar */}
      {!activeTool && (
        <Box
          sx={{
            bgcolor: "#111",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            overflowX: "auto",
            px: 1,
            py: 1,
            gap: 0.5,
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {tools.map((tool) => (
            <Button
              key={tool.label}
              onClick={() => handleToolTap(tool.label)}
              sx={{
                flexDirection: "column",
                gap: 0.25,
                flexShrink: 0,
                color: "rgba(255,255,255,0.7)",
                minWidth: 64,
                px: 1,
                py: 0.75,
                borderRadius: 1,
                "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
              }}
            >
              {tool.icon}
              <Typography sx={{ fontSize: 10, color: "inherit" }}>{tool.label}</Typography>
            </Button>
          ))}
        </Box>
      )}

      {activeTool && (
        <Box
          sx={{
            bgcolor: "#111",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            justifyContent: "center",
            py: 1,
          }}
        >
          <Button
            onClick={() => setActiveTool(null)}
            sx={{ color: "#FFE047", fontWeight: 700 }}
          >
            Done
          </Button>
        </Box>
      )}

      {/* Exit Confirmation Dialog */}
      <Dialog
        open={exitDialogOpen}
        onClose={() => setExitDialogOpen(false)}
        PaperProps={{ sx: { bgcolor: "#1e1e1e", borderRadius: 2, mx: 2 } }}
      >
        <DialogContent sx={{ pt: 3, pb: 1 }}>
          <Typography sx={{ color: "white", fontWeight: 600, mb: 1 }}>Discard changes?</Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
            If you exit now, your edits will be discarded. Exit?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => setExitDialogOpen(false)} sx={{ color: "rgba(255,255,255,0.7)" }}>
            Cancel
          </Button>
          <Button
            onClick={() => navigate("CreatePostScreen")}
            variant="contained"
            sx={{ bgcolor: "#FFE047", color: "#000", fontWeight: 700 }}
          >
            Exit
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}