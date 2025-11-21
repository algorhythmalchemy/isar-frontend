import React, { useEffect, useState } from "react";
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
import { useAuth } from "@/context/AuthContext";

/**
 * Extended LevelTableField component for form 6.5 with 4 levels and 3 years each
 * Structure: Each level has year1, year2, year3 fields
 */
export default function LevelTableFieldAffiliated({
  name,
  value, // Expected: array of 4 objects, each with {year1, year2, year3}
  disabled = false,
}) {
  const { setFieldValue, errors, touched } = useFormikContext();

  const { instituteData } = useAuth();

  const [yearLabels, setYearLabels] = useState(["Year-1", "Year-2", "Year-3"]);

  useEffect(() => {
    if (
      instituteData?.instituteId !== undefined ||
      instituteData?.instituteId !== ""
    ) {
      setYearLabels(instituteData?.eligibleAcademicYears);
    }
  }, [instituteData]);

  const levels = [
    { label: "Inter-Collegiate (University)/ District (0.5)", index: 0 },
    { label: "State (0.3)", index: 1 },
    { label: "Regional (0.1)", index: 2 },
    { label: "National (0.1)", index: 3 },
  ];
  const years = ["year1", "year2", "year3"];

  return (
    <TableContainer component={Paper} elevation={0} sx={{ boxShadow: "none" }}>
      <Table sx={{ border: "1px solid #e0e0e0" }}>
        <TableHead>
          <TableRow>
            <TableCell
              sx={{
                fontWeight: "bold",
                border: "1px solid #e0e0e0",
                backgroundColor: "#f5f5f5",
              }}
            >
              Level
            </TableCell>
            {levels.map((level) => (
              <TableCell
                key={level.index}
                align="center"
                sx={{
                  fontWeight: "bold",
                  border: "1px solid #e0e0e0",
                  backgroundColor: "#f5f5f5",
                }}
              >
                {level.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {years.map((yearKey, yearIndex) => (
            <TableRow key={yearKey}>
              {yearIndex === 0 && (
                <TableCell
                  rowSpan={years.length}
                  sx={{
                    fontWeight: "bold",
                    border: "1px solid #e0e0e0",
                    verticalAlign: "middle",
                  }}
                >
                  Number of students participated
                </TableCell>
              )}

              {levels.map((level) => {
                const levelData = value[level.index] || {};
                const fieldName = `${name}[${level.index}].${yearKey}`;
                const hasError = Boolean(
                  touched?.[name]?.[level.index]?.[yearKey] &&
                    errors?.[name]?.[level.index]?.[yearKey]
                );

                return (
                  <TableCell
                    key={`${level.index}-${yearKey}`}
                    sx={{ border: "1px solid #e0e0e0", padding: 1 }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        mb: 0.5,
                        color: "text.secondary",
                      }}
                    >
                      {yearLabels[yearIndex]}
                    </Typography>
                    <TextField
                      disabled={disabled}
                      name={fieldName}
                      value={levelData[yearKey] ?? ""}
                      onChange={(e) => {
                        const inputValue = e.target.value;
                        // Only allow numbers
                        if (inputValue === "" || /^\d+$/.test(inputValue)) {
                          setFieldValue(
                            fieldName,
                            inputValue === "" ? "" : Number(inputValue)
                          );
                        }
                      }}
                      error={hasError}
                      helperText={
                        hasError
                          ? errors[name][level.index][yearKey]
                          : undefined
                      }
                      variant="outlined"
                      size="small"
                      fullWidth
                      slotProps={{
                        input: {
                          readOnly: false,
                          inputMode: "numeric",
                          pattern: "[0-9]*",
                        },
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "8px",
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
