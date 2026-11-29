import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

const rows = [
  {
    id: 1,
    version: "Launcher 2.1.0",
    target: "All Hotels",
    devices: 412,
    status: "Completed"
  },
  {
    id: 2,
    version: "Launcher 2.2.0",
    target: "Hotel Ulin",
    devices: 120,
    status: "Scheduled"
  },
  {
    id: 3,
    version: "Launcher 2.3.0",
    target: "Royal Palace",
    devices: 84,
    status: "Draft"
  }
];

const columns = [
  { field: "version", headerName: "Version", flex: 1 },
  { field: "target", headerName: "Target", flex: 1 },
  { field: "devices", headerName: "Devices", width: 120 },
  {
    field: "status",
    headerName: "Status",
    width: 160,
    renderCell: (params:any) => (
      <Chip
        size="small"
        label={params.value}
        color={
          params.value === "Completed"
            ? "success"
            : params.value === "Scheduled"
            ? "warning"
            : "default"
        }
      />
    )
  }
];

export default function OTAUpdates() {
  return (
    <Box>

      <Typography variant="h4" fontWeight={700} mb={3}>
        OTA Updates
      </Typography>

      <Card sx={{ borderRadius:4 }}>
        <CardContent>

          <Box display="flex" gap={2} mb={3}>

            <Button variant="contained">
              New OTA
            </Button>

            <Button variant="outlined">
              Schedule
            </Button>

            <Button variant="outlined">
              Deploy Now
            </Button>

            <Button variant="outlined">
              Rollback
            </Button>

          </Box>

          <DataGrid
            rows={rows}
            columns={columns}
            disableRowSelectionOnClick
            pageSizeOptions={[10,25,50]}
            sx={{ height:600 }}
          />

        </CardContent>
      </Card>

    </Box>
  );
}
