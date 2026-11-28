import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState("admin@hotel.local");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  function handleLogin() {
    setError("");

    if (
      email === "admin@hotel.local" &&
      password === "admin123"
    ) {
      login({
        email,
        token: "development-token"
      });

      navigate("/dashboard");
      return;
    }

    setError("Invalid email or password.");
  }

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Card
          sx={{
            width: "100%",
            borderRadius: 4
          }}
        >
          <CardContent sx={{ p: 5 }}>
            <Stack spacing={3}>
              <Typography
                variant="h4"
                fontWeight={700}
              >
                Hotel Launcher Admin
              </Typography>

              <Typography color="text.secondary">
                Sign in to continue
              </Typography>

              {error && <Alert severity="error">{error}</Alert>}

              <TextField
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
              />

              <TextField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
              />

              <Button
                variant="contained"
                size="large"
                onClick={handleLogin}
              >
                Login
              </Button>

              <Typography
                variant="caption"
                color="text.secondary"
                align="center"
              >
                Development Login
                <br />
                admin@hotel.local
                <br />
                admin123
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}