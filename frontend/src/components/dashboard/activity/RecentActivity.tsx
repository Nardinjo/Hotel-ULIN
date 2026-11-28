import {
  Card,
  CardContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography
} from "@mui/material";

import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import TvRoundedIcon from "@mui/icons-material/TvRounded";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import MeetingRoomRoundedIcon from "@mui/icons-material/MeetingRoomRounded";

const activities = [
  {
    icon: <HotelRoundedIcon />,
    title: "Hotel Ulin added",
    time: "09:35"
  },
  {
    icon: <PaletteRoundedIcon />,
    title: "Branding updated",
    time: "09:40"
  },
  {
    icon: <MeetingRoomRoundedIcon />,
    title: "Room 305 created",
    time: "09:42"
  },
  {
    icon: <CloudUploadRoundedIcon />,
    title: "OTA package uploaded",
    time: "09:50"
  },
  {
    icon: <TvRoundedIcon />,
    title: "12 TVs synchronized",
    time: "10:05"
  }
];

export default function RecentActivity() {
  return (
    <Card
      sx={{
        height: 380,
        borderRadius: 4,
        boxShadow: "0 12px 35px rgba(0,0,0,.08)"
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          fontWeight={700}
          mb={2}
        >
          Recent Activity
        </Typography>

        <List>
          {activities.map((item, index) => (
            <ListItem key={index} disablePadding sx={{ mb: 2 }}>
              <ListItemAvatar>
                <Avatar
                  sx={{
                    bgcolor: "#2563eb15",
                    color: "#2563eb"
                  }}
                >
                  {item.icon}
                </Avatar>
              </ListItemAvatar>

              <ListItemText
                primary={item.title}
                secondary={item.time}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}