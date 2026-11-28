import {
  Card,
  CardContent,
  LinearProgress,
  Typography
} from "@mui/material";

export default function OTAProgressCard() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" fontWeight={700} mb={2}>
          OTA Deployment
        </Typography>

        <Typography variant="body2" mb={1}>
          Version 2.5.1
        </Typography>

        <LinearProgress
          variant="determinate"
          value={72}
          sx={{
            height: 10,
            borderRadius: 5
          }}
        />

        <Typography
          variant="caption"
          color="text.secondary"
          mt={1}
          display="block"
        >
          72% of devices updated
        </Typography>
      </CardContent>
    </Card>
  );
}