import {
  Avatar,
  Box,
  Chip,
  Stack,
  Typography
} from "@mui/material";
import WavingHandRoundedIcon from "@mui/icons-material/WavingHandRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";

export default function HeroHeader() {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <Box
      sx={{
        mb: 4,
        p: 4,
        borderRadius: 4,
        background:
          "linear-gradient(135deg,#0f172a 0%,#1e3a8a 55%,#2563eb 100%)",
        color: "white",
        overflow: "hidden",
        position: "relative"
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Box>
          <Chip
            icon={<HotelRoundedIcon />}
            label="Hotel TV Management Platform"
            sx={{
              mb: 2,
              bgcolor: "rgba(255,255,255,.15)",
              color: "white",
              "& .MuiChip-icon": {
                color: "white"
              }
            }}
          />

          <Typography
            variant="h3"
            fontWeight={800}
            gutterBottom
          >
            {greeting}, Leonard
            <WavingHandRoundedIcon
              sx={{
                ml: 1,
                verticalAlign: "middle"
              }}
            />
          </Typography>

          <Typography
            variant="h6"
            sx={{
              opacity: .85,
              maxWidth: 650
            }}
          >
            Monitor hotels, branding, rooms, Android TVs and OTA updates
            from a single management platform.
          </Typography>
        </Box>

        <Avatar
          sx={{
            width: 88,
            height: 88,
            bgcolor: "rgba(255,255,255,.18)",
            fontSize: 34,
            fontWeight: 700
          }}
        >
          HL
        </Avatar>
      </Stack>
    </Box>
  );
}