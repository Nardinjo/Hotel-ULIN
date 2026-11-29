import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";

type Props = {
  open: boolean;
  hotelId: number;
  onClose: () => void;
  onAssigned?: () => void;
};

export default function AssignRoomDialog({
  open,
  hotelId,
  onClose,
  onAssigned
}: Props) {

  const [devices,setDevices]=useState<any[]>([]);
  const [deviceId,setDeviceId]=useState("");
  const [roomNumber,setRoomNumber]=useState("");
  const [floor,setFloor]=useState("1");
  const [roomType,setRoomType]=useState("Standard");

  useEffect(()=>{
    if(!open) return;
    axios.get("http://localhost:3000/unassigned-tvs")
      .then(r=>setDevices(r.data))
      .catch(console.error);
  },[open]);

  async function assign(){

    await axios.post("http://localhost:3000/assign-tv",{
      deviceId,
      hotelId,
      roomNumber,
      floor:Number(floor),
      roomType
    });

    onAssigned?.();
    onClose();
  }

  return(
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">

      <DialogTitle>Assign TV</DialogTitle>

      <DialogContent>

        <TextField
          select
          fullWidth
          margin="normal"
          label="Online TV"
          value={deviceId}
          onChange={(e)=>setDeviceId(e.target.value)}
        >
          {devices.map((d:any)=>(
            <MenuItem key={d.deviceId} value={d.deviceId}>
              {d.ip} — {d.deviceId.substring(0,8)}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          margin="normal"
          label="Room"
          value={roomNumber}
          onChange={(e)=>setRoomNumber(e.target.value)}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Floor"
          value={floor}
          onChange={(e)=>setFloor(e.target.value)}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Room Type"
          value={roomType}
          onChange={(e)=>setRoomType(e.target.value)}
        />

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={assign}
        >
          Assign
        </Button>

      </DialogActions>

    </Dialog>
  );
}