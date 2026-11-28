import { Box, Toolbar } from "@mui/material";

import Sidebar from "../components/layout/Sidebar";
import TopBar from "../components/layout/TopBar";

type Props = {
  children: React.ReactNode;
};

const drawerWidth = 270;

export default function AppLayout({ children }: Props) {
  return (
    <Box sx={{ display: "flex" }}>
      <TopBar />

      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: `calc(100% - ${drawerWidth}px)`,
          bgcolor: "background.default",
          minHeight: "100vh",
          p: 3
        }}
      >
        <Toolbar />

        {children}
      </Box>
    </Box>
  );
}