import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

interface TopAppBarProps {
  title?: string;
  onBack?: () => void;
  actions?: React.ReactNode;
}

export function TopAppBar({ title, onBack, actions }: TopAppBarProps) {
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.paper", borderBottom: "1px solid", borderColor: "divider" }}>
      <Toolbar sx={{ minHeight: 56 }}>
        {onBack && (
          <IconButton edge="start" onClick={onBack} sx={{ mr: 1, color: "text.primary" }}>
            <ArrowBackIcon />
          </IconButton>
        )}
        {title && (
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600, color: "text.primary" }}>{title}</Typography>
        )}
        {actions}
      </Toolbar>
    </AppBar>
  );
}