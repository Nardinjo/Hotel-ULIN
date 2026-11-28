import { Box, Button, Stack, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

type Props = {
  title: string;
  subtitle?: string;
  buttonText?: string;
  onButtonClick?: () => void;
};

export default function PageHeader({
  title,
  subtitle,
  buttonText,
  onButtonClick
}: Props) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "flex-start", md: "center" }}
      spacing={2}
      sx={{ mb: 4 }}
    >
      <Box>
        <Typography variant="h4" fontWeight={800}>
          {title}
        </Typography>

        {subtitle && (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>

      {buttonText && (
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          size="large"
          onClick={onButtonClick}
          sx={{
            borderRadius: 3,
            textTransform: "none",
            px: 3
          }}
        >
          {buttonText}
        </Button>
      )}
    </Stack>
  );
}