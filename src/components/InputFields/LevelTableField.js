import React from "react";
import PropTypes from "prop-types";
import { useFormikContext } from "formik";
import {
  Table,
  TableHead,
  TableRow,
  TableContainer,
  TableCell,
  TableBody,
  TextField,
  Paper,
  Typography,
} from "@mui/material";

/**
 * Bulletproof LevelTableField
 *
 * Key fixes:
 * - Automatically detects and removes a first-column header accidentally included inside colLabels.
 * - Normalizes colLabels length to match fieldKeys (pad or trim).
 * - If rowHeader is used (single left cell spanning rows), DOES NOT render a left placeholder cell in subsequent rows
 *   — this fixes the layout shift you saw.
 * - Supports rowLabels (per-row left labels), rowHeader (single rowspan left label), or neither (renders empty left column).
 * - Falls back to formik.values[name] if `value` not provided; shows `defaultRows` empty rows when no data present.
 * - Numeric-only inputs stored as numbers (unless empty).
 */

export default function LevelTableField({
  name,
  value,
  fieldKeys = [],
  colLabels = [],
  rowLabels,
  firstColHeader,
  rowHeader,
  disabled = false,
  placeholder,
  maxRows = 99,
  defaultRows = 3,
}) {
  const { setFieldValue, errors, touched, values } = useFormikContext();

  // use explicit value if provided else fallback to formik values[name]
  const incomingRows = Array.isArray(value)
    ? value
    : Array.isArray(values?.[name])
      ? values[name]
      : [];

  // --- First-column detection logic ---
  let firstHeader = firstColHeader ? String(firstColHeader) : undefined;
  let colLabelsCopy = Array.isArray(colLabels) ? [...colLabels] : [];

  // Heuristic: if no explicit firstHeader but colLabels length == fieldKeys.length + 1,
  // treat colLabels[0] as the left-column header.
  if (!firstHeader && colLabelsCopy.length === fieldKeys.length + 1) {
    firstHeader = String(colLabelsCopy[0] ?? "");
    colLabelsCopy = colLabelsCopy.slice(1);
  }

  // Another heuristic: if first colLabel exactly equals a likely left-header token (e.g. "Level"), treat it as firstHeader
  if (!firstHeader && colLabelsCopy.length > 0) {
    const maybe = String(colLabelsCopy[0] ?? "");
    if (/^level$/i.test(maybe.trim())) {
      firstHeader = maybe;
      colLabelsCopy = colLabelsCopy.slice(1);
    }
  }

  // If a firstHeader was provided and the first colLabel duplicates it, remove duplicate
  if (firstHeader && colLabelsCopy.length > 0) {
    if (String(colLabelsCopy[0]).trim() === String(firstHeader).trim()) {
      colLabelsCopy = colLabelsCopy.slice(1);
    }
  }

  // --- Normalize column labels to exactly match fieldKeys length ---
  const normalizedColLabels = (() => {
    const wanted = fieldKeys.length;
    const now = colLabelsCopy.length;
    if (now === wanted) return colLabelsCopy;
    if (now > wanted) return colLabelsCopy.slice(0, wanted);
    // pad with sensible defaults
    const pad = Array.from(
      { length: wanted - now },
      (_, i) => `Col ${now + i + 1}`
    );
    return [...colLabelsCopy, ...pad];
  })();

  // --- Decide rows ---
  const rowsFromLabels = Array.isArray(rowLabels) && rowLabels.length > 0;
  let rowsData = rowsFromLabels ? [] : incomingRows.slice(0, maxRows);
  let rowsCount = rowsFromLabels ? rowLabels.length : rowsData.length;

  if (rowsCount === 0) {
    rowsCount = defaultRows;
    rowsData = Array.from({ length: rowsCount }, () => ({}));
  }

  const getPlaceholder = (rowIndex) => {
    if (Array.isArray(placeholder))
      return placeholder[rowIndex] ?? `Year ${rowIndex + 1}`;
    if (typeof placeholder === "string") return placeholder;
    return `Year ${rowIndex + 1}`;
  };

  const renderInputCell = (rowIndex, key, currentValue) => {
    const fieldName = `${name}[${rowIndex}].${key}`;
    const hasError = Boolean(
      touched?.[name]?.[rowIndex]?.[key] && errors?.[name]?.[rowIndex]?.[key]
    );

    return (
      <TableCell key={key} align="center">
        <TextField
          disabled={disabled}
          name={fieldName}
          placeholder={getPlaceholder(rowIndex)}
          value={currentValue ?? ""}
          onChange={(e) => {
            const val = e.target.value;
            // allow only digits or empty
            if (/^\d*$/.test(val)) {
              setFieldValue(fieldName, val === "" ? "" : Number(val));
            }
          }}
          error={hasError}
          helperText={hasError ? errors?.[name]?.[rowIndex]?.[key] : undefined}
          variant="outlined"
          size="small"
          fullWidth
          inputProps={{
            inputMode: "numeric",
            pattern: "[0-9]*",
            maxLength: 9,
          }}
          sx={{
            "& .MuiOutlinedInput-root": { borderRadius: "10px" },
          }}
        />
      </TableCell>
    );
  };

  return (
    <TableContainer component={Paper} elevation={0} sx={{ boxShadow: "none" }}>
      <Table sx={{ "& th, & td": { borderBottom: "none" }, border: 0 }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ textAlign: firstHeader ? "left" : "left" }}>
              <Typography variant="subtitle2">{firstHeader ?? ""}</Typography>
            </TableCell>

            {normalizedColLabels.map((lbl, idx) => (
              <TableCell key={idx} align="center">
                <Typography variant="subtitle2">{lbl}</Typography>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {Array.from({ length: rowsCount }).map((_, rowIndex) => {
            const rowObj = rowsFromLabels ? {} : rowsData[rowIndex] ?? {};
            const leftIsRowLabel = rowsFromLabels;
            const showRowHeaderCell =
              !rowsFromLabels && rowHeader && rowIndex === 0;

            return (
              <TableRow key={rowIndex}>
                {/* left column logic:
                    - rowLabels => render label cell every row
                    - rowHeader => render single rowspan cell only in first row; DO NOT render a placeholder in subsequent rows
                    - neither => render an empty cell each row to preserve alignment
                */}
                {
                  leftIsRowLabel ? (
                    <TableCell>
                      <Typography variant="body2">
                        {rowLabels[rowIndex] ?? ""}
                      </Typography>
                    </TableCell>
                  ) : showRowHeaderCell ? (
                    <TableCell rowSpan={rowsCount}>
                      <Typography variant="body2">{rowHeader}</Typography>
                    </TableCell>
                  ) : !leftIsRowLabel && !rowHeader ? (
                    <TableCell /> // empty left cell when nobody else provides left content
                  ) : null /* when rowHeader is used and this is NOT the first row => render nothing; rowspan covers this column */
                }

                {/* inputs: use fieldKeys for count/alignment */}
                {fieldKeys.map((key, colIndex) =>
                  renderInputCell(rowIndex, key, rowObj?.[key])
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

LevelTableField.propTypes = {
  name: PropTypes.string.isRequired,
  value: PropTypes.array,
  fieldKeys: PropTypes.arrayOf(PropTypes.string).isRequired,
  colLabels: PropTypes.arrayOf(PropTypes.string),
  rowLabels: PropTypes.arrayOf(PropTypes.string),
  firstColHeader: PropTypes.string,
  rowHeader: PropTypes.string,
  disabled: PropTypes.bool,
  placeholder: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  maxRows: PropTypes.number,
  defaultRows: PropTypes.number,
};
