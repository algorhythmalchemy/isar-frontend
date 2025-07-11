import React, { useEffect, useMemo, useState } from "react";
import { TextField, MenuItem } from "@mui/material";
import dayjs from "dayjs";

/**
 * Parses any valid year string or date format to extract a year (YYYY)
 */
const parseYear = (input) => {
  if (!input) return "";
  const parsed = dayjs(input, [
    "YYYY",
    "MM-YYYY",
    "DD-MM-YYYY",
    "YYYY-MM-DD",
    "DD/MM/YYYY",
    "MM/YYYY",
  ]);
  return parsed?.isValid() ? parsed.year() : "";
};

/**
 * YearDropdown component: Select a year from dropdown
 * Supports:
 * - controlled + uncontrolled mode
 * - flexible formats for value, minYear, maxYear
 * - integration with Formik
 */
const YearDropdown = ({
  label = "Select Year",
  name = "",
  value, // controlled mode
  onChange, // callback
  minYear = "1950",
  maxYear, // defaults to current year - 1
  required = false,
  disabled = false,
  fullWidth = true,
  helperText = "",
  error = false,
  sx = {},
}) => {
  const currentYear = dayjs().year();

  const parsedMinYear = parseYear(minYear) || 1950;
  const parsedMaxYear = parseYear(maxYear) || currentYear - 1;

  // Generate year options
  const years = useMemo(() => {
    if (parsedMinYear > parsedMaxYear) return [];
    return Array.from(
      { length: parsedMaxYear - parsedMinYear + 1 },
      (_, i) => parsedMinYear + i
    );
  }, [parsedMinYear, parsedMaxYear]);

  // Internal state for uncontrolled usage
  const [internalValue, setInternalValue] = useState("");

  // Parse external value if passed
  const parsedSelectedYear =
    value !== undefined ? parseYear(value) : internalValue;

  // Sync internal state with external value
  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(parseYear(value));
    }
  }, [value]);

  // Handle change and forward to parent
  const handleChange = (e) => {
    const selected = e.target.value;
    if (value === undefined) setInternalValue(selected); // uncontrolled fallback
    if (onChange) onChange(selected); // controlled: notify parent
  };

  return (
    <TextField
      autoComplete="off"
      select
      name={name}
      label={label}
      value={value || ""}
      onChange={handleChange}
      disabled={disabled}
      required={required}
      fullWidth={fullWidth}
      slotProps={{
        inputLabel: {
          shrink: true,
        },
        select: {
          displayEmpty: true,
        },
      }}
      helperText={helperText}
      error={error}
      sx={{ ...sx, minWidth: 200 }}
    >
      <MenuItem value="" disabled>
        {`Select ${label}`}
      </MenuItem>
      {years.map((year) => (
        <MenuItem key={year} value={year}>
          {year}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default YearDropdown;
