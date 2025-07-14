import React, { useState } from "react";
import { Box, Button, Grid, TextField, Typography, IconButton, Paper, Card, CardContent, Fade } from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";

const MAX_URLS = 5;

const emptyUrlEntry = { url: "", validity: "", shortcode: "" };

export default function ShortenerForm({ onSubmit, loading }) {
  const [urls, setUrls] = useState([{ ...emptyUrlEntry }]);

  const handleChange = (idx, field, value) => {
    setUrls((prev) => prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item)));
  };

  const handleAdd = () => {
    if (urls.length < MAX_URLS) setUrls((prev) => [...prev, { ...emptyUrlEntry }]);
  };

  const handleRemove = (idx) => {
    setUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(urls);
  };

  return (
    <Card elevation={4} sx={{ borderRadius: 3, background: "rgba(255,255,255,0.95)", p: 2 }}>
      <CardContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <Typography variant="h5" gutterBottom color="primary.main" sx={{ fontWeight: 700 }}>
            Shorten up to 5 URLs
          </Typography>
          {urls.map((entry, idx) => (
            <Fade in={true} timeout={500} key={idx}>
              <Paper elevation={2} sx={{ mb: 2, p: 2, background: idx % 2 === 0 ? "#f3e9fc" : "#e0f7fa" }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={5}>
                    <TextField
                      label="Long URL"
                      value={entry.url}
                      onChange={(e) => handleChange(idx, "url", e.target.value)}
                      fullWidth
                      required
                      autoComplete="off"
                      variant="outlined"
                      sx={{
                        background: "#fff",
                        borderRadius: 2,
                        '& .MuiOutlinedInput-root': {
                          '&:hover fieldset': { borderColor: 'primary.main' },
                          '&.Mui-focused fieldset': { borderColor: 'secondary.main' },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={6} md={2}>
                    <TextField
                      label="Validity (min)"
                      value={entry.validity}
                      onChange={(e) => handleChange(idx, "validity", e.target.value)}
                      type="number"
                      inputProps={{ min: 1 }}
                      fullWidth
                      autoComplete="off"
                      variant="outlined"
                      sx={{ background: "#fff", borderRadius: 2 }}
                    />
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <TextField
                      label="Custom Shortcode"
                      value={entry.shortcode}
                      onChange={(e) => handleChange(idx, "shortcode", e.target.value)}
                      fullWidth
                      autoComplete="off"
                      variant="outlined"
                      sx={{ background: "#fff", borderRadius: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <IconButton
                      aria-label="remove"
                      onClick={() => handleRemove(idx)}
                      disabled={urls.length === 1}
                      color="error"
                    >
                      <RemoveCircleOutlineIcon />
                    </IconButton>
                    {idx === urls.length - 1 && urls.length < MAX_URLS && (
                      <IconButton aria-label="add" onClick={handleAdd} color="primary">
                        <AddCircleOutlineIcon />
                      </IconButton>
                    )}
                  </Grid>
                </Grid>
              </Paper>
            </Fade>
          ))}
          <Button type="submit" variant="contained" color="secondary" disabled={loading} size="large" sx={{ mt: 2, fontWeight: 600, borderRadius: 2 }}>
            Shorten URLs
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
} 