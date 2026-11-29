import { Box, Link } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { Link as RouterLink } from "react-router-dom";
import { useHotels } from "../../../hooks/useHotels";

export default function HotelsTable() {
  const { hotels, loading } = useHotels();

  const columns: GridColDef[] = [
    {
      field: "hotel",
      headerName: "Hotel",
      flex: 1,
      renderCell: (params) => (
        <Link
          component={RouterLink}
          to={`/hotel/${params.row.id}`}
          underline="hover"
          fontWeight={600}
        >
          {params.value}
        </Link>
      ),
    },
    {
      field: "city",
      headerName: "City",
      flex: 1,
    },
    {
      field: "rooms",
      headerName: "Rooms",
      width: 120,
      type: "number",
    },
  ];

  const rows = hotels.map((h: any) => ({
    id: h.id,
    hotel: h.name,
    city: h.city,
    rooms: h.rooms ?? 0,
  }));

  return (
    <Box sx={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        pageSizeOptions={[10, 25, 50]}
        disableRowSelectionOnClick
      />
    </Box>
  );
}