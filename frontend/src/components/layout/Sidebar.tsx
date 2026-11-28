import {
  Drawer,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import MeetingRoomRoundedIcon from "@mui/icons-material/MeetingRoomRounded";
import TvRoundedIcon from "@mui/icons-material/TvRounded";
import LiveTvRoundedIcon from "@mui/icons-material/LiveTvRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import SystemUpdateRoundedIcon from "@mui/icons-material/SystemUpdateRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

import { NavLink } from "react-router-dom";

import SidebarHeader from "./sidebar/SidebarHeader";
import SidebarFooter from "./sidebar/SidebarFooter";

const drawerWidth = 270;

const menu = [
  { text: "Dashboard", icon: <DashboardRoundedIcon />, path: "/dashboard" },
  { text: "Hotels", icon: <HotelRoundedIcon />, path: "/hotels" },
  { text: "Rooms", icon: <MeetingRoomRoundedIcon />, path: "/rooms" },
  { text: "Devices", icon: <TvRoundedIcon />, path: "/devices" },
  { text: "IPTV", icon: <LiveTvRoundedIcon />, path: "/iptv" },
  { text: "Branding", icon: <PaletteRoundedIcon />, path: "/branding" },
  { text: "Apps", icon: <AppsRoundedIcon />, path: "/apps" },
  { text: "Messages", icon: <CampaignRoundedIcon />, path: "/messages" },
  { text: "OTA Updates", icon: <SystemUpdateRoundedIcon />, path: "/ota" },
  { text: "Analytics", icon: <AnalyticsRoundedIcon />, path: "/analytics" },
  { text: "Settings", icon: <SettingsRoundedIcon />, path: "/settings" }
];

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          borderRight: "1px solid rgba(255,255,255,.08)",
          bgcolor: "#111827",
          color: "#fff",
          display: "flex",
          flexDirection: "column"
        }
      }}
    >
      <SidebarHeader />

      <Box sx={{ flexGrow: 1, overflowY: "auto", py: 1 }}>
        <List>
          {menu.map((item) => (
            <ListItemButton
              key={item.text}
              component={NavLink}
              to={item.path}
              sx={{
                mx: 1,
                my: 0.5,
                borderRadius: 2,
                "&.active": {
                  bgcolor: "primary.main",
                  color: "#fff",
                  "& .MuiListItemIcon-root": {
                    color: "#fff"
                  }
                }
              }}
            >
              <ListItemIcon sx={{ color: "grey.400", minWidth: 42 }}>
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
      </Box>

      <SidebarFooter />
    </Drawer>
  );
}