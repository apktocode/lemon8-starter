import { useState, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";

import CreatePostScreen from "./screens/CreatePostScreen";
import PhotoEditorScreen from "./screens/PhotoEditorScreen";
import PublishPostScreen from "./screens/PublishPostScreen";
import PostDetailScreen from "./screens/PostDetailScreen";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import SearchScreen from "./screens/SearchScreen";
import NotificationsScreen from "./screens/NotificationsScreen";
import ChatConversationScreen from "./screens/ChatConversationScreen";
import MessageRequestsScreen from "./screens/MessageRequestsScreen";
import MessagingPermissionsScreen from "./screens/MessagingPermissionsScreen";
import ShareViaDMScreen from "./screens/ShareViaDMScreen";
import ProfileScreen from "./screens/ProfileScreen";
import SettingsScreen from "./screens/SettingsScreen";
import EditProfileScreen from "./screens/EditProfileScreen";
import SearchResultsScreen from "./screens/SearchResultsScreen";

const SCREENS: Record<string, React.FC<{ navigate: (screen: string) => void }>> = {
  "CreatePostScreen": CreatePostScreen,
  "PhotoEditorScreen": PhotoEditorScreen,
  "PublishPostScreen": PublishPostScreen,
  "PostDetailScreen": PostDetailScreen,
  "LoginScreen": LoginScreen,
  "HomeScreen": HomeScreen,
  "SearchScreen": SearchScreen,
  "NotificationsScreen": NotificationsScreen,
  "ChatConversationScreen": ChatConversationScreen,
  "MessageRequestsScreen": MessageRequestsScreen,
  "MessagingPermissionsScreen": MessagingPermissionsScreen,
  "ShareViaDMScreen": ShareViaDMScreen,
  "ProfileScreen": ProfileScreen,
  "SettingsScreen": SettingsScreen,
  "EditProfileScreen": EditProfileScreen,
  "SearchResultsScreen": SearchResultsScreen,
};

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#1DB954" },
    background: { default: "#121212", paper: "#1E1E1E" },
  },
  typography: { fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif" },
});

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(() => {
    const p = new URLSearchParams(window.location.search).get("screen");
    return p && SCREENS[p] ? p : "LoginScreen";
  });

  const bottomTabs = ["HomeScreen","SearchScreen","CreatePostScreen","NotificationsScreen","ProfileScreen"];

  const safeNavigate = (s: string) => {
    setCurrentScreen(SCREENS[s] ? s : "LoginScreen");
    window.parent.postMessage({ type: "screen-changed", screen: s }, "*");
  };

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === "navigate" && e.data.screen) {
        safeNavigate(e.data.screen);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  const ScreenComponent = SCREENS[currentScreen] || SCREENS["LoginScreen"];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100dvh", bgcolor: "background.default", maxWidth: 430, mx: "auto", position: "relative" }}>
        {ScreenComponent && <ScreenComponent navigate={safeNavigate} />}
        {bottomTabs.includes(currentScreen) && (
          <Box sx={{ position: "fixed", bottom: 0, left: 0, right: 0, display: "flex", justifyContent: "center", bgcolor: "background.paper", borderTop: "1px solid rgba(255,255,255,0.12)", zIndex: 10 }}>
            <Box sx={{ display: "flex", maxWidth: 430, width: "100%", justifyContent: "space-around" }}>
              {bottomTabs.map((tab: string) => (
                <Box key={tab} onClick={() => safeNavigate(tab)} sx={{ py: 1, px: 2, cursor: "pointer", opacity: currentScreen === tab ? 1 : 0.6, borderTop: currentScreen === tab ? "2px solid" : "2px solid transparent", borderColor: "primary.main", minHeight: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Box sx={{ fontSize: 12 }}>{tab.replace("Screen", "")}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Box>
    </ThemeProvider>
  );
}
