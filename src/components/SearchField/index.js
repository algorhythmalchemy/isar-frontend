import React, { useState, useEffect } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  CircularProgress,
  Tooltip,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

export default function SearchField({
  onSearch,
  onClear,
  debounceDelay = 500,
  canSearch = true, // parent permission
  disabledMessage = "Search is disabled", // tooltip message
}) {
  const [loading, setLoading] = useState(false);
  const [debounceTimer, setDebounceTimer] = useState(null);

  const formik = useFormik({
    initialValues: { query: "" },
    validationSchema: Yup.object({
      query: Yup.string()
        .test(
          "valid-search",
          "Enter valid Email, Mobile Number, or Name",
          (value) => {
            if (!value) return true;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const mobileRegex = /^[0-9]{10}$/;
            return (
              emailRegex.test(value) ||
              mobileRegex.test(value) ||
              value.length >= 3
            );
          }
        )
        .nullable(),
    }),
    onSubmit: async (values) => {
      if (!values.query) return;
      setLoading(true);
      try {
        await onSearch(values.query);
      } finally {
        setLoading(false);
      }
    },
  });

  // Debounced search only if canSearch is true
  useEffect(() => {
    if (!canSearch) return; // skip if parent denies
    if (!formik.values.query) return;
    if (formik.errors.query) return;

    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      formik.handleSubmit();
    }, debounceDelay);

    setDebounceTimer(timer);

    return () => clearTimeout(timer);
  }, [formik.values.query, canSearch]);

  // Trigger search on Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!canSearch) return; // skip if disabled
      if (debounceTimer) clearTimeout(debounceTimer);
      formik.handleSubmit();
    }
  };

  // Clear input
  const handleClear = () => {
    formik.setFieldValue("query", "");
    if (onClear) onClear();
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      <Tooltip title={!canSearch ? disabledMessage : ""}>
        <span>
          {/* span needed because Tooltip doesn’t work on disabled elements */}
          <TextField
            fullWidth
            placeholder="Search by Email, Name, or Mobile"
            variant="outlined"
            size="small"
            name="query"
            value={formik.values.query}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            onKeyDown={handleKeyDown}
            error={formik.touched.query && Boolean(formik.errors.query)}
            helperText={formik.touched.query && formik.errors.query}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Tooltip title={!canSearch ? disabledMessage : ""}>
                    <span>
                      <IconButton
                        onClick={formik.handleSubmit}
                        disabled={loading || !formik.values.query || !canSearch}
                      >
                        {loading ? (
                          <CircularProgress size={20} />
                        ) : (
                          <SearchIcon />
                        )}
                      </IconButton>
                    </span>
                  </Tooltip>
                </InputAdornment>
              ),
              endAdornment: formik.values.query && (
                <InputAdornment position="end">
                  <IconButton onClick={handleClear}>
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </span>
      </Tooltip>
    </form>
  );
}
