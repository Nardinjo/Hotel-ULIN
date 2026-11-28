import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";

const rows = [
  {
    id: 1,
    hotel: "Hotel Ulin",
    city: "Tirana",
    rooms: 120
  },
  {
    id: 2,
    hotel: "Royal Palace",
    city: "Durres",
    rooms: 85
  },
  {
    id: 3,
    hotel: "Grand Benghazi",
    city: "Benghazi",
    rooms: 310
  }
];

const columns: GridColDef[] = [
  {
    field: "hotel",
    headerName: "Hotel",
    flex: 1
  },
  {
    field: "city",
    headerName: "City",
    flex: 1
  },
  {
    field: "rooms",
    headerName: "Rooms",
    type: "number",
    width: 120
  }
];

export default function HotelsTable() {
  return (
    <Box
      sx={{
        height: 500,
        width: "100%"
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        pageSizeOptions={[10, 25, 50]}
        disableRowSelectionOnClick
      />
    </Box>
  );
}