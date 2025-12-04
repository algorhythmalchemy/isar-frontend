import React from "react";

import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { useFormikContext } from "formik";

import { useAuth } from "@/context/AuthContext";

import { LOCAL_YEAR_DATA } from "@/utils/constant";
const FincialYearField = ({
  name,
  value,
  option = [],
  label = "Financial Year",
  disabled = false,
}) => {
  const { setFieldValue, errors, touched } = useFormikContext();
  const { instituteData } = useAuth();
  const yearsData =
    instituteData?.eligibleAcademicYears?.length > 0
      ? instituteData?.eligibleAcademicYears
      : LOCAL_YEAR_DATA;

  // Determine which keys to use for the 3 columns
  const getKeys = () => {
    if (
      typeof value === "undefined" ||
      !value ||
      value.length === 0 ||
      (value.length === 1 && typeof value[0] === "undefined")
    ) {
      return ["year1", "year2", "year3"];
    }

    const keys = value?.[0] ? Object.keys(value?.[0]) : [];
    if (
      keys.includes("higherEducation") &&
      keys.includes("placed") &&
      keys.includes("entrepreneur")
    ) {
      return ["higherEducation", "placed", "entrepreneur"];
    }
    return ["year1", "year2", "year3"];
  };

  const fieldKeys = getKeys();
  return (
    <TableContainer component={Paper} elevation={0} sx={{ boxShadow: "none" }}>
      <Table
        sx={{
          border: "1px solid #000",
          "& td, & th": {
            border: "1px solid #000",
            textAlign: "center",
          },
        }}
      >
        <TableHead>
          <TableRow>
            <TableCell>
              {/* If the label contains a colon, display it directly. Otherwise, translate it. */}
              <Typography variant="body2">
                {label.includes(":") ? label : label}
              </Typography>
            </TableCell>
            {yearsData?.map((label, index) => (
              <TableCell key={index} align="right">
                {label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {value?.map((row, rowIndex) => {
            const label =
              option?.[rowIndex] || option?.[0] || `Row ${rowIndex + 1}`;

            return (
              <TableRow key={rowIndex}>
                <TableCell>
                  {/* If the label contains a colon, display it directly. Otherwise, translate it. */}
                  <Typography variant="body2">
                    {label.includes(":") ? label : label}
                  </Typography>
                </TableCell>

                {fieldKeys.map((fieldKey, colIndex) => {
                  const fieldName = `${name}[${rowIndex}].${fieldKey}`;
                  const fieldError =
                    touched?.[name]?.[rowIndex]?.[fieldKey] &&
                    errors?.[name]?.[rowIndex]?.[fieldKey];

                  const customHelperText = fieldError
                    ? `Year ${colIndex + 1} is required`
                    : undefined;

                  return (
                    <TableCell key={colIndex}>
                      <TextField
                        disabled={disabled}
                        required
                        name={fieldName}
                        type="text"
                        variant="outlined"
                        value={row?.[fieldKey] ?? ""}
                        onChange={(e) => {
                          if (e.target.value >= 0) {
                            setFieldValue(fieldName, e.target.value);
                          }
                        }}
                        slotProps={{
                          input: {
                            readOnly: false,
                            inputMode: "numeric",
                            pattern: "[0-9]*",
                            maxLength: 5,
                          },
                        }}
                        error={Boolean(fieldError)}
                        helperText={customHelperText}
                        fullWidth
                        InputLabelProps={{
                          shrink: true,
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
};

export default FincialYearField;
