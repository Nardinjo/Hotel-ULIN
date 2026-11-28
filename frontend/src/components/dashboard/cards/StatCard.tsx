import {
  Card,
  CardContent,
  Typography,
  Stack,
  Box
} from "@mui/material";

type Props = {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
};

export default function StatCard({
  title,
  value,
  icon,
  color = "#2563eb"
}: Props) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        height: "100%",
        boxShadow: 4,
        transition: "0.25s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 8
        }
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight={700}
            >
              {value}
            </Typography>
          </Box>

          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 3,
              bgcolor: color,
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            {icon}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
