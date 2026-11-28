import { Box, Chip } from "@mui/material";

export default function SidebarFooter() {
  return (
    <Box
      sx={{
        mt: "auto",
        p: 2,
        display: "flex",
        justifyContent: "center"
      }}
    >
      <Chip
        color="success"
        label="Server Online"
        variant="filled"
      />
    </Box>
  );
}