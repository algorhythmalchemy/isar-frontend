import React, { useState, useEffect, useRef } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

export default function SearchField({
  query = "", // controlled by parent
  onQueryChange, // notify parent
  onSearch, // async search
  onClear, // clear callback
  debounceDelay = 500,
  placeholder = "Search by Email, Name, or Mobile",
}) {
  const [loading, setLoading] = useState(false);

  // Refs
  const inputRef = useRef(null);
  const debounceRef = useRef(null);
  const internalClearRef = useRef(false); // true only when we cleared locally
  const prevPropQueryRef = useRef(query);

  const formik = useFormik({
    initialValues: { query },
    enableReinitialize: true,
    validationSchema: Yup.object({
      query: Yup.string()
        .test("valid-search", "Enter valid input", (value) => {
          if (!value) return true;
          return value.length >= 1;
        })
        .nullable(),
    }),
    onSubmit: async (values) => {
      if (!values.query) return;
      setLoading(true);
      try {
        await onSearch(values.query);
      } finally {
        setLoading(false);
        // keep focus after submit
        inputRef.current?.focus();
      }
    },
  });

  // Debounced search when typing
  useEffect(() => {
    const val = formik.values.query;
    if (!val || formik.errors.query) return;

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      formik.handleSubmit();
    }, debounceDelay);

    return () => clearTimeout(debounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.query, formik.errors.query, debounceDelay]);

  // Detect parent-driven resets (prop -> empty) and fire onClear once
  useEffect(() => {
    const prev = prevPropQueryRef.current;
    const curr = query;

    if (prev && curr === "" && !internalClearRef.current) {
      // parent cleared
      if (debounceRef.current) clearTimeout(debounceRef.current);
      onClear?.();
      // keep focus if we’re on the page
      inputRef.current?.focus();
    }

    // when internal clear propagates to prop, drop the flag
    if (internalClearRef.current && curr === "") {
      internalClearRef.current = false;
    }

    prevPropQueryRef.current = curr;
  }, [query, onClear]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (debounceRef.current) clearTimeout(debounceRef.current);
      formik.handleSubmit();
      // immediate refocus for snappy UX
      inputRef.current?.focus();
    }
  };

  const handleClear = () => {
    // mark as internal to avoid duplicate onClear via effect
    internalClearRef.current = true;

    // update local + parent
    formik.setFieldValue("query", "");
    onQueryChange?.("");

    // call onClear exactly once here
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onClear?.();

    // keep focus
    inputRef.current?.focus();
  };

  const handleChange = (e) => {
    formik.handleChange(e);
    onQueryChange?.(e.target.value);
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      <TextField
        inputRef={inputRef}
        fullWidth
        placeholder={placeholder}
        variant="outlined"
        size="small"
        name="query"
        value={formik.values.query}
        onChange={handleChange}
        onBlur={formik.handleBlur}
        onKeyDown={handleKeyDown}
        error={formik.touched.query && Boolean(formik.errors.query)}
        helperText={formik.touched.query && formik.errors.query}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <IconButton
                onClick={() => {
                  if (debounceRef.current) clearTimeout(debounceRef.current);
                  formik.handleSubmit();
                  // keep focus after search icon click
                  inputRef.current?.focus();
                }}
                disabled={loading || !formik.values.query}
              >
                {loading ? <CircularProgress size={20} /> : <SearchIcon />}
              </IconButton>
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
    </form>
  );
}
