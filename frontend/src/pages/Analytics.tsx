import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent
} from "@mui/material";

export default function Analytics() {
  const stats = [
    { title: "Hotels", value: 18 },
    { title: "TVs", value: 1248 },
    { title: "Online", value: "97.8%" },
    { title: "APK Version", value: "2.4.1" }
  ];

  return (
    <Box>

      <Typography variant="h4" fontWeight={700} mb={4}>
        Analytics
      </Typography>

      <Grid container spacing={3}>

        {stats.map((s) => (
          <Grid size={{ xs:12, sm:6, md:3 }} key={s.title}>
            <Card sx={{ borderRadius:4 }}>
              <CardContent>
                <Typography color="text.secondary">
                  {s.title}
                </Typography>

                <Typography
                  variant="h3"
                  fontWeight={700}
                >
                  {s.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}

        <Grid size={{ xs:12 }}>
          <Card sx={{ borderRadius:4 }}>
            <CardContent>
              <Typography variant="h6">
                Device statistics will be displayed here.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </Box>
  );
}
