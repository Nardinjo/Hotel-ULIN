import { useState } from "react";
import { Box, Typography, Grid, Card, CardContent, Chip, Button } from "@mui/material";
import { useParams } from "react-router-dom";
import useTVs from "../hooks/useTVs";
import AssignRoomDialog from "../components/AssignRoomDialog";

export default function HotelTVs() {
  const { id } = useParams();
  const tvs = useTVs();
  const [open, setOpen] = useState(false);

  const hotelTVs = tvs.filter((t: any) => Number(t.hotel_id) === Number(id));

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" mb={3}>
        <Typography variant="h4" fontWeight={700}>
          Hotel TVs
        </Typography>

        <Button
          variant="contained"
          onClick={() => setOpen(true)}
        >
          Assign TV
        </Button>
      </Box>

      <Grid container spacing={3}>
        {hotelTVs.map((tv: any) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={tv.device_id}>
            <Card sx={{ borderRadius: 4 }}>
              <CardContent>

                <Typography variant="h6">
                  Room {tv.room ?? "-"}
                </Typography>

                <Typography color="text.secondary">
                  {tv.ip}
                </Typography>

                <Typography color="text.secondary" mb={2}>
                  {tv.device_id}
                </Typography>

                <Chip
                  label={tv.online ? "Online" : "Offline"}
                  color={tv.online ? "success" : "error"}
                />

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <AssignRoomDialog
        open={open}
        hotelId={Number(id)}
        onClose={() => setOpen(false)}
        onAssigned={() => window.location.reload()}
      />
    </Box>
  );
}