import {
  Card,
  CardContent,
  Stack,
  TextField,
  Button,
} from "@mui/material";

type Props = {
  hotelName: string;
  welcomeMessage: string;
  onHotelNameChange: (value: string) => void;
  onWelcomeMessageChange: (value: string) => void;
  onSave: () => void;
};

export default function BrandingForm({
  hotelName,
  welcomeMessage,
  onHotelNameChange,
  onWelcomeMessageChange,
  onSave,
}: Props) {
  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent>
        <Stack spacing={3}>
          <TextField
            fullWidth
            label="Hotel Name"
            value={hotelName}
            onChange={(e) => onHotelNameChange(e.target.value)}
          />

          <TextField
            fullWidth
            label="Welcome Message"
            value={welcomeMessage}
            onChange={(e) => onWelcomeMessageChange(e.target.value)}
          />

          <Button
            variant="contained"
            size="large"
            onClick={onSave}
          >
            Save Branding
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}