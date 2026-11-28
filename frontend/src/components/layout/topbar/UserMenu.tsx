import {
  Avatar,
  Box,
  Typography
} from "@mui/material";

export default function UserMenu() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2
      }}
    >
      <Avatar>L</Avatar>

      <Box>
        <Typography fontWeight={600}>
          Leonard Lamaj
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          Project Manager
        </Typography>
      </Box>
    </Box>
  );
}
