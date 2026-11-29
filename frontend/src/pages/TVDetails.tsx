import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Chip,
  Stack
} from "@mui/material";
import { useParams } from "react-router-dom";

export default function TVDetails() {
  const { deviceId } = useParams();

  return (
    <Box>

      <Typography variant="h4" fontWeight={700}>
        TV #{deviceId}
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Android TV Management
      </Typography>

      <Grid container spacing={3}>

        <Grid size={{ xs:12, md:4 }}>
          <Card>
            <CardContent>
              <Typography variant="h6">Device</Typography>

              <Stack spacing={1} mt={2}>
                <Typography>Room: 101</Typography>
                <Typography>IP: 192.168.1.101</Typography>
                <Typography>Model: TCL 55"</Typography>
                <Typography>Android 12</Typography>

                <Chip
                  color="success"
                  label="ONLINE"
                />
              </Stack>

            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs:12, md:8 }}>
          <Card>
            <CardContent>

              <Typography variant="h6" mb={3}>
                Remote Actions
              </Typography>

              <Grid container spacing={2}>

                <Grid size={{ xs:6, md:3 }}>
                  <Button fullWidth variant="contained">
                    Reboot
                  </Button>
                </Grid>

                <Grid size={{ xs:6, md:3 }}>
                  <Button fullWidth variant="contained">
                    Screenshot
                  </Button>
                </Grid>

                <Grid size={{ xs:6, md:3 }}>
                  <Button fullWidth variant="contained">
                    Install APK
                  </Button>
                </Grid>

                <Grid size={{ xs:6, md:3 }}>
                  <Button fullWidth variant="contained">
                    Push Branding
                  </Button>
                </Grid>

                <Grid size={{ xs:6, md:3 }}>
                  <Button fullWidth variant="outlined">
                    Restart App
                  </Button>
                </Grid>

                <Grid size={{ xs:6, md:3 }}>
                  <Button fullWidth variant="outlined">
                    OTA Update
                  </Button>
                </Grid>

                <Grid size={{ xs:6, md:3 }}>
                  <Button fullWidth variant="outlined">
                    View Logs
                  </Button>
                </Grid>

                <Grid size={{ xs:6, md:3 }}>
                  <Button fullWidth variant="outlined">
                    Open Shell
                  </Button>
                </Grid>

              </Grid>

            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </Box>
  );
}
