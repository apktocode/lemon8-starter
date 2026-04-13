import Chip from "@mui/material/Chip";

interface HashtagChipProps {
  label: string;
  onClick?: () => void;
}

export function HashtagChip({ label, onClick }: HashtagChipProps) {
  return (
    <Chip
      label={`#${label}`}
      size="small"
      onClick={onClick}
      sx={{ bgcolor: "rgba(255,220,50,0.15)", color: "#FFD700", fontSize: 12, cursor: "pointer", "&:hover": { bgcolor: "rgba(255,220,50,0.25)" } }}
    />
  );
}