import {
  Card,
  CardContent,
  Chip,
  Stack,
  Typography
} from "@mui/material";

export default function NetworkStatusCard() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" fontWeight={700} mb={2}>
          Network Status
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap">
          <Chip label="API Online" color="success" />
          <Chip label="MQTT Connected" color="success" />
          <Chip label="ADB Ready" color="success" />
          <Chip label="OTA Ready" color="primary" />
        </Stack>
      </CardContent>
    </Card>
  );
}