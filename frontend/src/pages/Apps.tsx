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
    app: "Hotel Launcher",
    version: "2.1.0",
    package: "com.hotel.launcher",
    status: "Current"
  },
  {
    id: 2,
    app: "Netflix",
    version: "9.5.1",
    package: "com.netflix.ninja",
    status: "Installed"
  },
  {
    id: 3,
    app: "YouTube",
    version: "5.11.2",
    package: "com.google.android.youtube.tv",
    status: "Installed"
  }
];

const columns = [
  { field: "app", headerName: "Application", flex: 1 },
  { field: "package", headerName: "Package", flex: 1.4 },
  { field: "version", headerName: "Version", width: 140 },
  {
    field: "status",
    headerName: "Status",
    width: 150,
    renderCell: (params:any) => (
      <Chip
        size="small"
        label={params.value}
        color={params.value === "Current" ? "success" : "primary"}
      />
    )
  }
];

export default function Apps() {
  return (
    <Box>

      <Typography variant="h4" fontWeight={700} mb={3}>
        APK Manager
      </Typography>

      <Card sx={{ borderRadius:4 }}>
        <CardContent>

          <Box
            display="flex"
            gap={2}
            mb={3}
          >
            <Button variant="contained">
              Upload APK
            </Button>

            <Button variant="outlined">
              Deploy to Hotel
            </Button>

            <Button variant="outlined">
              Deploy to Selected TVs
            </Button>
          </Box>

          <DataGrid
            rows={rows}
            columns={columns}
            pageSizeOptions={[10,25,50]}
            disableRowSelectionOnClick
            sx={{ height:600 }}
          />

        </CardContent>
      </Card>

    </Box>
  );
}
