import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button
} from "@mui/material";
import { useState } from "react";
import { hotelService } from "../../../services/hotelService";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

export default function AddHotelDialog({
  open,
  onClose,
  onCreated
}: Props) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");

  const save = async () => {
    await hotelService.createHotel({
      name,
      city
    });

    onCreated?.();
    onClose();
    setName("");
    setCity("");
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add Hotel</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          margin="normal"
          label="Hotel Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          fullWidth
          margin="normal"
          label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button variant="contained" onClick={save}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}