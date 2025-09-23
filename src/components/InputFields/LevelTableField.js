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
}) {
  const { setFieldValue, errors, touched } = useFormikContext();
  console.log("name===", name);
  console.log("value====", value);
  console.log("fieldKeys===", fieldKeys);
  console.log("colLabels====", colLabels);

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

          {value.map((row, rowIndex) => (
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
                      value={row[key] ?? ""}
                      onChange={(e) =>
                        setFieldValue(fieldName, Number(e.target.value))
                      }
                      placeholder={`Year ${rowIndex + 1}`}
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
