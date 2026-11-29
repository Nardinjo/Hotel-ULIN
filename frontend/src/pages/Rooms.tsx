import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

const rows = [
  {
    id: 1,
    room: "101",
    guest: "Available",
    tv: "TV-001",
    floor: 1,
    status: "Ready"
  },
  {
    id: 2,
    room: "102",
    guest: "John Smith",
    tv: "TV-002",
    floor: 1,
    status: "Occupied"
  },
  {
    id: 3,
    room: "201",
    guest: "Available",
    tv: "TV-015",
    floor: 2,
    status: "Cleaning"
  }
];

const columns = [
  { field: "room", headerName: "Room", flex: 1 },
  { field: "floor", headerName: "Floor", width: 100 },
  { field: "guest", headerName: "Guest", flex: 1 },
  { field: "tv", headerName: "TV", flex: 1 },
  {
    field: "status",
    headerName: "Status",
    flex: 1,
    renderCell: (params:any) => (
      <Chip
        size="small"
        label={params.value}
        color={
          params.value === "Ready"
            ? "success"
            : params.value === "Occupied"
            ? "primary"
            : "warning"
        }
      />
    )
  }
];

export default function Rooms() {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Rooms
      </Typography>

      <Card sx={{ borderRadius:4 }}>
        <CardContent>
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
