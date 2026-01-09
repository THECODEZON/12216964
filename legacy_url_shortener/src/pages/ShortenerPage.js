import React, { useState, useEffect } from "react";
import ShortenerForm from "../components/ShortenerForm";
import ShortenerResults from "../components/ShortenerResults";
import { Box, Container, Alert } from "@mui/material";
import { isValidUrl, isValidValidity, isValidShortcode, areShortcodesUnique } from "../utils/validation";
import { Log } from "../utils/logging";
import { saveShortenedUrls, getShortenedUrls } from "../services/storage";

const ShortenerPage = ({ redirectMode }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    setResults(getShortenedUrls());
  }, []);

  const validateEntries = (urls) => {
    const errs = urls.map((entry, idx) => {
      if (!isValidUrl(entry.url)) return "Invalid URL format.";
      if (!isValidValidity(entry.validity)) return "Validity must be a positive integer.";
      if (!isValidShortcode(entry.shortcode)) return "Shortcode must be 3-20 alphanumeric characters.";
      return null;
    });
    if (!areShortcodesUnique(urls)) {
      return errs.map((e, i) => e || (urls[i].shortcode ? "Shortcodes must be unique." : null));
    }
    return errs;
  };

  const handleSubmit = async (urls) => {
    setErrors([]);
    const validationErrors = validateEntries(urls);
    if (validationErrors.some(Boolean)) {
      setErrors(validationErrors);
      await Log("frontend", "error", "validation", `Validation failed: ${JSON.stringify(validationErrors)}`);
      return;
    }
    setLoading(true);
    await Log("frontend", "info", "shortener", `Submitting ${urls.length} URLs for shortening.`);
    // Placeholder: simulate API call
    setTimeout(() => {
      const newResults = urls.map((entry, idx) => ({
        ...entry,
        shortUrl: `http://localhost:3000/fake${idx + 1}`,
        expiry: entry.validity || 30,
        error: null,
        createdAt: new Date().toISOString(),
      }));
      setResults(newResults);
      saveShortenedUrls(newResults);
      setLoading(false);
    }, 1000);
  };

  if (redirectMode) {
    // Placeholder for redirect logic
    return <div>Redirecting...</div>;
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <ShortenerForm onSubmit={handleSubmit} loading={loading} />
        {errors.some(Boolean) && (
          <Box sx={{ mt: 2 }}>
            {errors.map((err, idx) =>
              err ? <Alert severity="error" key={idx}>{`Entry ${idx + 1}: ${err}`}</Alert> : null
            )}
          </Box>
        )}
        <ShortenerResults results={results} />
      </Box>
    </Container>
  );
};

export default ShortenerPage; 