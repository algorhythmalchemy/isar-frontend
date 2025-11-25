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
import { useTranslation } from "react-i18next";
import { useAuth } from "@/context/AuthContext";

/**
 * FinancialYearField
 *
 * Props:
 *   name: string - base path in Formik (e.g. "form2Student21")
 *   value: array of objects
 *   option: array of labels for each row
 */
export default function FinancialYearField({
  name,
  value,
  option = [],
  label = "Financial Year",
  disabled = false,
  InputMode,
  Pattern,
}) {
  const { setFieldValue, errors, touched } = useFormikContext();
  const { t } = useTranslation();
  const { instituteData } = useAuth();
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
                {label.includes(":") ? label : t(label)}
              </Typography>
            </TableCell>

            {instituteData?.eligibleAcademicYears?.map((item) => (
              <TableCell key={item}>{item}</TableCell>
            ))}
            {/* <TableCell>{t("Year-1")}</TableCell>
            <TableCell>{t("Year-2")}</TableCell>
            <TableCell>{t("Year-3")}</TableCell> */}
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
                    {label.includes(":") ? label : t(label)}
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
}
