import { Card, CardContent, Typography, Box } from "@mui/material";

type Props = {
  hotelName: string;
  welcomeMessage: string;
  wallpaper?: File | null;
};

export default function TVPreview({
  hotelName,
  welcomeMessage,
  wallpaper,
}: Props) {
  const wallpaperUrl = wallpaper ? URL.createObjectURL(wallpaper) : undefined;

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent>
        <Typography variant="h6" mb={2}>
          TV Preview
        </Typography>

        <Box
          sx={{
            height: 420,
            borderRadius: 3,
            overflow: "hidden",
            position: "relative",
            backgroundColor: "#111827",
            backgroundImage: wallpaperUrl ? `url(${wallpaperUrl})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
          }}
        >
          <Typography variant="h4" fontWeight={700}>
            {hotelName}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            {welcomeMessage}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}