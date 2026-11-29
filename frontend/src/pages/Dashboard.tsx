import Grid from "@mui/material/Grid";

import HeroHeader from "../components/dashboard/hero/HeroHeader";
import StatCard from "../components/dashboard/cards/StatCard";

import OnlineStatusChart from "../components/dashboard/charts/OnlineStatusChart";
import OccupancyChart from "../components/dashboard/charts/OccupancyChart";
import DeviceBrandChart from "../components/dashboard/charts/DeviceBrandChart";
import OnlineTrendChart from "../components/dashboard/charts/OnlineTrendChart";


import RecentActivityCard from "../components/dashboard/rightpanel/RecentActivityCard";
import SystemHealthCard from "../components/dashboard/rightpanel/SystemHealthCard";
import NetworkStatusCard from "../components/dashboard/rightpanel/NetworkStatusCard";
import OTAProgressCard from "../components/dashboard/rightpanel/OTAProgressCard";
import { useDashboard } from "../hooks/useDashboard";

import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import TvRoundedIcon from "@mui/icons-material/TvRounded";
import MeetingRoomRoundedIcon from "@mui/icons-material/MeetingRoomRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import CloudDoneRoundedIcon from "@mui/icons-material/CloudDoneRounded";

export default function Dashboard() {
  const stats = useDashboard();

  return (
    <>
      <HeroHeader />

      <Grid container spacing={3}>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            title="Hotels"
            value={stats.hotels}
            icon={<HotelRoundedIcon />}
            color="#2563eb"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            title="Rooms"
            value={stats.rooms}
            icon={<MeetingRoomRoundedIcon />}
            color="#7c3aed"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            title="TVs"
            value={stats.devices}
            icon={<TvRoundedIcon />}
            color="#16a34a"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            title="Occupancy"
            value={`${stats.online}/${stats.devices}`}
            icon={<ApartmentRoundedIcon />}
            color="#f59e0b"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            title="Alerts"
            value={stats.offline}
            icon={<WarningAmberRoundedIcon />}
            color="#dc2626"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <StatCard
            title="System"
            value="Healthy"
            icon={<CloudDoneRoundedIcon />}
            color="#0ea5e9"
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <OnlineTrendChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <SystemHealthCard />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <OnlineStatusChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <OccupancyChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <DeviceBrandChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <RecentActivityCard />
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <div>LatestHotels Disabled</div>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <NetworkStatusCard />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <OTAProgressCard />
        </Grid>

      </Grid>
    </>
  );
}