import { useHotels } from "../../../hooks/useHotels";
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

export default function LatestHotels() {
  const { hotels } = useHotels();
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
            {hotels.slice(0,5).map((hotel:any) => (
              <TableRow key={hotel.name}>
                <TableCell>{hotel.name}</TableCell>
                <TableCell>{hotel.city}</TableCell>
                <TableCell align="right">{hotel.rooms}</TableCell>
                <TableCell align="right">0</TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label="Online"
                    color="success"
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