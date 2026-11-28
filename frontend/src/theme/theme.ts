import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#2563eb"
    },
    secondary: {
      main: "#06b6d4"
    },
    background: {
      default: "#0f172a",
      paper: "#1e293b"
    }
  },

  shape: {
    borderRadius: 14
  },

  typography: {
    fontFamily: "Inter, Roboto, sans-serif",
    h4: {
      fontWeight: 700
    },
    h5: {
      fontWeight: 700
    },
    h6: {
      fontWeight: 600
    }
  }
});

export default theme;
