import {
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Typography
} from "@mui/material";

const data = [
  "Hotel Ulin connected",
  "TV #234 restarted",
  "OTA Update completed",
  "New hotel added",
  "Branding updated"
];

export default function RecentActivityCard() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" fontWeight={700} mb={2}>
          Recent Activity
        </Typography>

        <List dense>
          {data.map((item) => (
            <ListItem key={item} disablePadding>
              <ListItemText primary={item} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}