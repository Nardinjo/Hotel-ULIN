import { useState } from "react";
import { Box, Grid, Typography, Stack } from "@mui/material";

import BrandingForm from "../components/branding/forms/BrandingForm";
import BrandAssets from "../components/branding/cards/BrandAssets";
import TVPreview from "../components/branding/preview/TVPreview";

export default function Branding() {
  const [hotelName, setHotelName] = useState("Hotel Ulin");
  const [welcomeMessage, setWelcomeMessage] = useState(
    "Welcome to Hotel Ulin"
  );

  const [logo, setLogo] = useState<File | null>(null);
  const [wallpaper, setWallpaper] = useState<File | null>(null);
  const [bootVideo, setBootVideo] = useState<File | null>(null);

  const saveBranding = async () => {
    const form = new FormData();

    form.append("hotelName", hotelName);
    form.append("welcomeMessage", welcomeMessage);

    if (logo) {
      form.append("logo", logo);
    }

    if (wallpaper) {
      form.append("wallpaper", wallpaper);
    }

    if (bootVideo) {
      form.append("bootvideo", bootVideo);
    }

    const response = await fetch("http://localhost:3000/upload/branding", {
      method: "POST",
      body: form,
    });

    if (!response.ok) {
      alert("Upload failed");
      return;
    }

    alert("Branding saved successfully.");
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Branding Manager
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Configure hotel branding for all TVs.
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Stack spacing={3}>
            <BrandingForm
              hotelName={hotelName}
              welcomeMessage={welcomeMessage}
              onHotelNameChange={setHotelName}
              onWelcomeMessageChange={setWelcomeMessage}
              onSave={saveBranding}
            />

            <BrandAssets
              title="Hotel Logo"
              file={logo}
              accept={{
                "image/*": [".png", ".jpg", ".jpeg", ".svg"],
              }}
              onDrop={setLogo}
            />

            <BrandAssets
              title="Wallpaper"
              file={wallpaper}
              accept={{
                "image/*": [".png", ".jpg", ".jpeg", ".webp"],
              }}
              onDrop={setWallpaper}
            />

            <BrandAssets
              title="Boot Video"
              file={bootVideo}
              accept={{
                "video/*": [".mp4", ".mov", ".webm"],
              }}
              onDrop={setBootVideo}
            />
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <TVPreview
            hotelName={hotelName}
            welcomeMessage={welcomeMessage}
            wallpaper={wallpaper}
          />
        </Grid>
      </Grid>
    </Box>
  );
}