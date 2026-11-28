import {
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Stack,
  Box
} from "@mui/material";

const metrics = [
  { label: "API Server", value: 100 },
  { label: "Database", value: 98 },
  { label: "Storage", value: 74 },
  { label: "Memory", value: 61 },
  { label: "CPU", value: 43 }
];

export default function SystemHealth() {
  return (
    <Card
      sx={{
        borderRadius: 4,
        height: 380,
        boxShadow: "0 12px 35px rgba(0,0,0,.08)"
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          fontWeight={700}
          mb={3}
        >
          System Health
        </Typography>

        <Stack spacing={3}>
          {metrics.map((item) => (
            <Box key={item.label}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 1
                }}
              >
                <Typography variant="body2">
                  {item.label}
                </Typography>

                <Typography
                  variant="body2"
                  fontWeight={700}
                >
                  {item.value}%
                </Typography>
              </Box>

              <LinearProgress
                variant="determinate"
                value={item.value}
                sx={{
                  height: 10,
                  borderRadius: 10
                }}
              />
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}