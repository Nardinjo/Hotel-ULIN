import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button
} from "@mui/material";
import TvRoundedIcon from "@mui/icons-material/TvRounded";
import MeetingRoomRoundedIcon from "@mui/icons-material/MeetingRoomRounded";
import WifiRoundedIcon from "@mui/icons-material/WifiRounded";
import LiveTvRoundedIcon from "@mui/icons-material/LiveTvRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import { Link, useParams } from "react-router-dom";

const modules = [
  {
    title: "TVs",
    icon: <TvRoundedIcon sx={{ fontSize: 40 }} />,
    path: "tvs"
  },
  {
    title: "Rooms",
    icon: <MeetingRoomRoundedIcon sx={{ fontSize: 40 }} />,
    path: "rooms"
  },
  {
    title: "WiFi",
    icon: <WifiRoundedIcon sx={{ fontSize: 40 }} />,
    path: "wifi"
  },
  {
    title: "IPTV",
    icon: <LiveTvRoundedIcon sx={{ fontSize: 40 }} />,
    path: "iptv"
  },
  {
    title: "Branding",
    icon: <PaletteRoundedIcon sx={{ fontSize: 40 }} />,
    path: "branding"
  },
  {
    title: "Settings",
    icon: <SettingsRoundedIcon sx={{ fontSize: 40 }} />,
    path: "settings"
  }
];

export default function HotelDetails() {
  const { id } = useParams();

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Hotel #{id}
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Hotel Management Console
      </Typography>

      <Grid container spacing={3}>
        {modules.map((m) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={m.title}>
            <Card sx={{ borderRadius: 4 }}>
              <CardContent
                sx={{
                  textAlign: "center",
                  py: 5
                }}
              >
                {m.icon}

                <Typography
                  variant="h6"
                  mt={2}
                  mb={3}
                  fontWeight={700}
                >
                  {m.title}
                </Typography>

                <Button
                  fullWidth
                  component={Link}
                  to={`/hotel/${id}/${m.path}`}
                  variant="contained"
                >
                  Open
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
