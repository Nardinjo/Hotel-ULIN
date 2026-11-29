import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Stack
} from "@mui/material";

export default function Branding() {
  return (
    <Box>

      <Typography variant="h4" fontWeight={700} mb={1}>
        Branding Manager
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Configure the hotel identity shown on every TV.
      </Typography>

      <Grid container spacing={3}>

        <Grid size={{ xs:12, md:7 }}>
          <Card sx={{ borderRadius:4 }}>
            <CardContent>

              <Stack spacing={3}>

                <TextField
                  fullWidth
                  label="Hotel Name"
                  defaultValue="Hotel Ulin"
                />

                <TextField
                  fullWidth
                  label="Welcome Message"
                  defaultValue="Welcome to Hotel Ulin"
                />

                <Button variant="outlined">
                  Upload Logo
                </Button>

                <Button variant="outlined">
                  Upload Wallpaper
                </Button>

                <Button variant="outlined">
                  Upload Boot Video
                </Button>

                <Button
                  variant="contained"
                  size="large"
                >
                  Save Branding
                </Button>

              </Stack>

            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs:12, md:5 }}>
          <Card sx={{ borderRadius:4 }}>
            <CardContent>

              <Typography variant="h6" mb={3}>
                TV Preview
              </Typography>

              <Box
                sx={{
                  height:420,
                  borderRadius:3,
                  bgcolor:"#111827",
                  color:"white",
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"center",
                  fontSize:26,
                  fontWeight:700
                }}
              >
                Hotel Preview
              </Box>

            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </Box>
  );
}
