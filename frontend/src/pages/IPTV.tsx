import {
  Box,
  Typography,
  Card,
  CardContent,
  Button
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

const rows = [
  { id: 1, number: 1, name: "BBC News", group: "News", hd: "HD" },
  { id: 2, number: 2, name: "CNN", group: "News", hd: "HD" },
  { id: 3, number: 10, name: "National Geographic", group: "Documentary", hd: "4K" },
  { id: 4, number: 20, name: "Sky Sports", group: "Sports", hd: "HD" }
];

const columns = [
  { field: "number", headerName: "CH", width: 90 },
  { field: "name", headerName: "Channel", flex: 1 },
  { field: "group", headerName: "Category", width: 180 },
  { field: "hd", headerName: "Quality", width: 120 }
];

export default function IPTV() {
  return (
    <Box>

      <Typography variant="h4" fontWeight={700} mb={3}>
        IPTV Manager
      </Typography>

      <Card sx={{ borderRadius:4 }}>
        <CardContent>

          <Box
            display="flex"
            justifyContent="space-between"
            mb={3}
          >
            <Button variant="contained">
              Import M3U
            </Button>

            <Button variant="outlined">
              Push to TVs
            </Button>
          </Box>

          <DataGrid
            rows={rows}
            columns={columns}
            disableRowSelectionOnClick
            pageSizeOptions={[25,50,100]}
            sx={{ height:600 }}
          />

        </CardContent>
      </Card>

    </Box>
  );
}
