import React, { useEffect, useState } from "react";
import { getShortenedUrls, getClicks } from "../services/storage";
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";

const StatisticsPage = () => {
  const [urls, setUrls] = useState([]);
  const [clicks, setClicks] = useState({});

  useEffect(() => {
    setUrls(getShortenedUrls());
    setClicks(getClicks());
  }, []);

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>Shortened URL Statistics</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Expiry (min)</TableCell>
              <TableCell>Clicks</TableCell>
              <TableCell>Click Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {urls.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell>{row.shortUrl}</TableCell>
                <TableCell>{row.url}</TableCell>
                <TableCell>{row.createdAt ? new Date(row.createdAt).toLocaleString() : "-"}</TableCell>
                <TableCell>{row.expiry}</TableCell>
                <TableCell>{(clicks[row.shortUrl]?.length) || 0}</TableCell>
                <TableCell>
                  {(clicks[row.shortUrl]?.length)
                    ? clicks[row.shortUrl].map((c, i) => (
                        <div key={i}>
                          {c.timestamp} | {c.source} | {c.geo}
                        </div>
                      ))
                    : "-"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default StatisticsPage; 