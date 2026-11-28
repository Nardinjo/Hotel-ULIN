import {
  Card,
  CardContent,
  Typography,
  Stack,
  LinearProgress,
  Box
} from "@mui/material";

const items = [
  { title: "API Server", value: 100, color: "success" as const },
  { title: "Database", value: 95, color: "success" as const },
  { title: "MQTT Broker", value: 88, color: "warning" as const },
  { title: "OTA Service", value: 92, color: "success" as const }
];

export default function SystemHealthCard() {
  return (
    <Card sx={{ height: "100%", borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" fontWeight={700} mb={3}>
          System Health
        </Typography>

        <Stack spacing={3}>
          {items.map((item) => (
            <Box key={item.title}>
              <Typography variant="body2" mb={1}>
                {item.title}
              </Typography>

              <LinearProgress
                variant="determinate"
                value={item.value}
                color={item.color}
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}