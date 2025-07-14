import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link as RouterLink } from "react-router-dom";
import { ThemeProvider, CssBaseline, createTheme, AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import ShortenerPage from "./pages/ShortenerPage";
import StatisticsPage from "./pages/StatisticsPage";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#5B2C6F", // deep purple
      light: "#8E44AD",
      dark: "#2E0854",
      contrastText: "#fff",
    },
    secondary: {
      main: "#00B8D4", // cyan
      light: "#5DF2D6",
      dark: "#008394",
      contrastText: "#fff",
    },
    background: {
      default: "#F4F6FB",
      paper: "#fff",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: 'Inter, Roboto, Arial, sans-serif',
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static" color="primary" elevation={2}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: 1 }}>
              URL Shortener
            </Typography>
            <Button color="inherit" component={RouterLink} to="/">Shorten</Button>
            <Button color="inherit" component={RouterLink} to="/stats">Statistics</Button>
          </Toolbar>
        </AppBar>
        <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)", pb: 6 }}>
          <Routes>
            <Route path="/" element={<ShortenerPage />} />
            <Route path="/stats" element={<StatisticsPage />} />
            <Route path=":shortcode" element={<ShortenerPage redirectMode />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
