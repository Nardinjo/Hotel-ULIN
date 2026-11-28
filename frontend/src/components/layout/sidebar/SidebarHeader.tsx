import { Avatar, Box, Typography } from "@mui/material";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";

export default function SidebarHeader() {
  return (
    <Box
      sx={{
        p: 3,
        display: "flex",
        alignItems: "center",
        gap: 2,
        borderBottom: "1px solid rgba(255,255,255,.08)"
      }}
    >
      <Avatar
        sx={{
          width: 54,
          height: 54,
          bgcolor: "primary.main"
        }}
      >
        <HotelRoundedIcon />
      </Avatar>

      <Box>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, lineHeight: 1.1 }}
        >
          Hotel Launcher
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Enterprise
        </Typography>
      </Box>
    </Box>
  );
}