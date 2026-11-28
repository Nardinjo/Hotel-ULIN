import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip
} from "@mui/material";

const hotels = [
  {
    name: "Hotel Ulin",
    city: "Tirana",
    rooms: 120,
    tvs: 120,
    status: "Online"
  },
  {
    name: "Royal Palace",
    city: "Durres",
    rooms: 86,
    tvs: 86,
    status: "Online"
  },
  {
    name: "Sea View Resort",
    city: "Vlore",
    rooms: 214,
    tvs: 212,
    status: "Warning"
  },
  {
    name: "Mountain Hotel",
    city: "Permet",
    rooms: 58,
    tvs: 58,
    status: "Online"
  },
  {
    name: "Grand Benghazi",
    city: "Benghazi",
    rooms: 320,
    tvs: 318,
    status: "Offline"
  }
];

export default function LatestHotels() {
  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: "0 12px 35px rgba(0,0,0,.08)"
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight={700} mb={2}>
          Latest Hotels
        </Typography>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell><b>Hotel</b></TableCell>
              <TableCell><b>City</b></TableCell>
              <TableCell align="right"><b>Rooms</b></TableCell>
              <TableCell align="right"><b>TVs</b></TableCell>
              <TableCell><b>Status</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {hotels.map((hotel) => (
              <TableRow key={hotel.name}>
                <TableCell>{hotel.name}</TableCell>
                <TableCell>{hotel.city}</TableCell>
                <TableCell align="right">{hotel.rooms}</TableCell>
                <TableCell align="right">{hotel.tvs}</TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={hotel.status}
                    color={
                      hotel.status === "Online"
                        ? "success"
                        : hotel.status === "Warning"
                        ? "warning"
                        : "error"
                    }
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}