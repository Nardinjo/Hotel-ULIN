import { Box, Grid, Card, CardContent, Typography, Button } from "@mui/material";

const actions = [
  "Reboot",
  "Shutdown",
  "Wake Up",
  "Install APK",
  "Launch App",
  "OTA Update",
  "Sync Branding",
  "Sync IPTV",
  "Take Screenshot",
  "Clear Cache",
  "Factory Reset",
  "Refresh Status"
];

export default function TVRemote() {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        TV Remote Control
      </Typography>

      <Grid container spacing={2}>
        {actions.map((action) => (
          <Grid key={action} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <Card>
              <CardContent>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                >
                  {action}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
