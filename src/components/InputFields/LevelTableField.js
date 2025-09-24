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

export default function LevelTableField({
  name,
  value,
  fieldKeys,
  colLabels,
  rowHeader,
  disabled = false,
  placeholder,
}) {
  const { setFieldValue, errors, touched } = useFormikContext();
  console.log("name===", name);
  console.log("value====", value);
  console.log("fieldKeys===", fieldKeys);
  console.log("colLabels====", colLabels);
  // const placeholder = ['2022-23', '2023-24', '2024-25']
  return (
    <TableContainer component={Paper} elevation={0} sx={{ boxShadow: "none" }}>
      <Table sx={{ "& th, & td": { borderBottom: "none" }, border: 0 }}>
        <TableHead>
          <TableRow />
          <TableRow>
            {colLabels.map((lbl) => (
              <TableCell key={lbl}>
                <Typography variant="subtitle2">{lbl}</Typography>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          <TableRow>
            <TableCell rowSpan={value.length + 1}>{rowHeader}</TableCell>
          </TableRow>

          {value.slice(0, 3).map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {fieldKeys.map((key) => {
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
                      // placeholder={
                      //   placeholder[rowIndex] || `Year ${rowIndex + 1}`
                      // }
                      value={row?.[key] ?? ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        // ✅ Only allow digits (0–9)
                        if (/^\d*$/.test(val)) {
                          setFieldValue(
                            fieldName,
                            val === "" ? "" : Number(val)
                          );
                        }
                      }}
                      error={hasError}
                      helperText={
                        hasError ? errors[name][rowIndex][key] : undefined
                      }
                      variant="outlined"
                      size="small"
                      fullWidth
                      slotProps={{
                        input: {
                          readOnly: false,
                          inputMode: "numeric",
                          pattern: "[0-9]*",
                          maxLength: 5,
                        },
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
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
