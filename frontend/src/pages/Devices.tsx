import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Alert from "@mui/material/Alert";

import DeviceCard from "../components/DeviceCard";
import useTVs from "../hooks/useTVs";

export default function Devices() {
  const tvs = useTVs();

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        TV Fleet
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Live connected televisions
      </Typography>

      {tvs.length === 0 ? (
        <Alert severity="info">
          No TVs are currently connected.
        </Alert>
      ) : (
        <Grid container spacing={3}>
          {tvs.map((tv) => (
            <Grid
              key={tv.device_id}
              size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
            >
              <DeviceCard {...tv} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
