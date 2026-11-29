import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Divider
} from "@mui/material";

export interface DeviceCardProps {
  device_id: string;
  hotel?: string;
  room?: string;
  ip: string;
  mac: string;
  manufacturer?: string;
  model?: string;
  launcher_version?: string;
  online: number;
  last_seen?: string;
}

export default function DeviceCard(props: DeviceCardProps) {
  return (
    <Card sx={{ borderRadius: 3, height: "100%" }}>
      <CardContent>
        <Stack spacing={1.5}>
          <Typography variant="h6" fontWeight={700}>
            {props.room || "Unassigned TV"}
          </Typography>

          <Chip
            label={props.online ? "ONLINE" : "OFFLINE"}
            color={props.online ? "success" : "error"}
            size="small"
            sx={{ width: "fit-content" }}
          />

          <Divider />

          <Typography variant="body2">
            <strong>Hotel:</strong> {props.hotel || "-"}
          </Typography>

          <Typography variant="body2">
            <strong>IP:</strong> {props.ip}
          </Typography>

          <Typography variant="body2">
            <strong>MAC:</strong> {props.mac}
          </Typography>

          <Typography variant="body2">
            <strong>Brand:</strong> {props.manufacturer || "-"}
          </Typography>

          <Typography variant="body2">
            <strong>Model:</strong> {props.model || "-"}
          </Typography>

          <Typography variant="body2">
            <strong>Launcher:</strong> {props.launcher_version || "-"}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Last Seen: {props.last_seen || "-"}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
