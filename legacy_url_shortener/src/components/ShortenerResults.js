import React from "react";
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Link, Alert, Grow } from "@mui/material";
import { recordClick } from "../services/storage";
import { Log } from "../utils/logging";

export default function ShortenerResults({ results }) {
  if (!results || results.length === 0) return null;

  const handleClick = async (shortUrl, e) => {
    e.preventDefault();
    recordClick(shortUrl, "results_table");
    await Log("frontend", "info", "click", `Short URL clicked: ${shortUrl}`);
    window.open(shortUrl, "_blank", "noopener");
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" gutterBottom color="primary.main" sx={{ fontWeight: 700 }}>
        Shortened URLs
      </Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3, background: "rgba(255,255,255,0.97)" }}>
        <Table>
          <TableHead>
            <TableRow sx={{ background: "linear-gradient(90deg, #e0c3fc 0%, #8ec5fc 100%)" }}>
              <TableCell sx={{ fontWeight: 600 }}>Original URL</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Short URL</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Expiry (min)</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Error</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {results.map((row, idx) => (
              <Grow in={true} timeout={500 + idx * 100} key={idx}>
                <TableRow hover sx={{ transition: "background 0.2s", '&:hover': { background: "#f3e9fc" } }}>
                  <TableCell>{row.url}</TableCell>
                  <TableCell>
                    {row.shortUrl ? (
                      <Link href={row.shortUrl} target="_blank" rel="noopener" onClick={(e) => handleClick(row.shortUrl, e)} color="secondary" underline="hover" sx={{ fontWeight: 600, fontSize: 16 }}>
                        {row.shortUrl}
                      </Link>
                    ) : "-"}
                  </TableCell>
                  <TableCell>{row.expiry}</TableCell>
                  <TableCell>
                    {row.error ? <Alert severity="error">{row.error}</Alert> : "-"}
                  </TableCell>
                </TableRow>
              </Grow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
} 