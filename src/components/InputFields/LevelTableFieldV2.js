import React from "react";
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

export default function LevelTableFieldV2({
  name,
  value,
  fieldKeys,
  colLabels,
  rowLabels,
  firstColHeader,
  disabled = false,
}) {
  const { setFieldValue, errors, touched } = useFormikContext();
  const tableValue = Array.isArray(value) ? value : [];

  return (
    <TableContainer component={Paper} elevation={0} sx={{ boxShadow: "none" }}>
      <Table sx={{ "& th, & td": { borderBottom: "none" }, border: 0 }}>
        <TableHead>
          <TableRow>
            <TableCell>
              <Typography variant="subtitle2">{firstColHeader}</Typography>
            </TableCell>
            {colLabels.map((lbl) => (
              <TableCell key={lbl} align="center">
                <Typography variant="subtitle2">{lbl}</Typography>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rowLabels.map((rowLabel, rowIndex) => {
            const rowData = tableValue[rowIndex] || {};
            return (
              <TableRow key={rowIndex}>
                <TableCell>
                  <Typography variant="body2">{rowLabel}</Typography>
                </TableCell>
                {fieldKeys.map((key, colIndex) => {
                  const fieldName = `${name}[${rowIndex}].${key}`;
                  const hasError = Boolean(
                    touched?.[name]?.[rowIndex]?.[key] &&
                      errors?.[name]?.[rowIndex]?.[key]
                  );
                  return (
                    <TableCell key={key}>
                      <TextField
                        disabled={disabled}
                        name={fieldName}
                        placeholder={colLabels[colIndex]}
                        value={rowData?.[key] ?? ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (/^\d*$/.test(val)) {
                            setFieldValue(
                              fieldName,
                              val === "" ? "" : Number(val)
                            );
                          }
                        }}
                        error={hasError}
                        helperText={
                          hasError ? errors[name]?.[rowIndex]?.[key] : undefined
                        }
                        variant="outlined"
                        size="small"
                        fullWidth
                        inputProps={{
                          inputMode: "numeric",
                          pattern: "[0-9]*",
                          maxLength: 5,
                        }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                          },
                        }}
                      />
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
