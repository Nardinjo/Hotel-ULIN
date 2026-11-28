import {
  Stack,
  TextField,
  MenuItem,
  InputAdornment
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

type Props = {
  search: string;
  setSearch: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
};

export default function HotelsToolbar({
  search,
  setSearch,
  status,
  setStatus
}: Props) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2}
      sx={{ mb: 3 }}
    >
      <TextField
        fullWidth
        placeholder="Search hotels..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchRoundedIcon />
            </InputAdornment>
          )
        }}
      />

      <TextField
        select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        sx={{ minWidth: 180 }}
      >
        <MenuItem value="all">All Status</MenuItem>
        <MenuItem value="online">Online</MenuItem>
        <MenuItem value="warning">Warning</MenuItem>
        <MenuItem value="offline">Offline</MenuItem>
      </TextField>
    </Stack>
  );
}