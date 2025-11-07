import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useFormikContext, getIn } from "formik";
import { useAuth } from "@/context/AuthContext";

export default function OpdLpdTable({
  name,
  value,
  option = [],
  disabled = false,
  label,
  Pattern,
}) {
  const { setFieldValue, errors, touched } = useFormikContext();
  const { instituteData } = useAuth();

  const years = ["year1", "year2", "year3"];
  const subFields = ["opd", "ipd"];

  return (
    <TableContainer component={Paper} elevation={0} sx={{ boxShadow: "none" }}>
      <Table
        sx={{
          borderCollapse: "collapse",
          border: "1px solid #000",
          "& td, & th": {
            border: "1px solid #000",
            textAlign: "center",
          },
        }}
      >
        <TableHead>
          {/* Header Row 1 */}
          <TableRow>
            <TableCell
              rowSpan={2}
              sx={{
                fontWeight: "bold",
                verticalAlign: "middle",
                width: "220px",
              }}
            >
              {label}
            </TableCell>
            {/* {years.map((year, i) => (
              <TableCell
                key={i}
                align="center"
                colSpan={2}
                sx={{ fontWeight: "bold", textAlign: "center" }}
              >
                {`Year-${i + 1}`}
              </TableCell>
            ))} */}

            {instituteData?.eligibleAcademicYears?.map((item) => (
              <TableCell
                key={item}
                align="center"
                colSpan={2}
                sx={{ fontWeight: "bold", textAlign: "center" }}
              >
                {item}
              </TableCell>
            ))}
          </TableRow>

          {/* Header Row 2 (OPD / IPD) */}
          <TableRow>
            {years.map((_, i) =>
              subFields.map((sub, j) => (
                <TableCell
                  key={`${i}-${j}`}
                  align="center"
                  sx={{ fontWeight: "bold", textAlign: "center" }}
                >
                  {sub === "opd" ? "O.P.D" : "I.P.D"}
                </TableCell>
              ))
            )}
          </TableRow>
        </TableHead>

        <TableBody>
          {value.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              <TableCell>
                <Typography variant="body2">
                  {option?.[rowIndex] || `Row ${rowIndex + 1}`}
                </Typography>
              </TableCell>

              {years.map((year) =>
                subFields.map((subField) => {
                  const fieldName = `${name}[${rowIndex}].${year}.${subField}`;
                  const error = getIn(errors, fieldName);
                  const isTouched = getIn(touched, fieldName);
                  const showError = Boolean(error && isTouched);

                  return (
                    <TableCell
                      key={fieldName}
                      align="center"
                      sx={{ textAlign: "center" }}
                    >
                      <TextField
                        type="text"
                        disabled={disabled}
                        variant="outlined"
                        fullWidth
                        size="small"
                        value={row?.[year]?.[subField] ?? ""}
                        onChange={(e) =>
                          setFieldValue(fieldName, e.target.value)
                        }
                        error={showError}
                        helperText={showError ? error : ""}
                        inputProps={{
                          maxLength: 12,
                          style: { textAlign: "center" },
                          pattern: Pattern,
                        }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                          },
                        }}
                      />
                    </TableCell>
                  );
                })
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
