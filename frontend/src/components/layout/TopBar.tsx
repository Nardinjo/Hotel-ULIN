import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  Chip
} from "@mui/material";

import {
  Notifications,
  DarkMode
} from "@mui/icons-material";

const drawerWidth = 270;

export default function TopBar() {
  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={1}
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: "#111827"
      }}
    >
      <Toolbar>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700
          }}
        >
          HOTEL OS
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Chip
          label="245 TVs Online"
          color="success"
          sx={{ mr: 2 }}
        />

        <IconButton color="inherit">
          <Notifications />
        </IconButton>

        <IconButton color="inherit">
          <DarkMode />
        </IconButton>

        <Avatar sx={{ ml: 2 }}>
          G
        </Avatar>

      </Toolbar>
    </AppBar>
  );
}