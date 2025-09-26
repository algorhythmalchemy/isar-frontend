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
} from "@mui/material";

import { useFormikContext } from "formik";

const LaboratoryInvestigationsTable = ({ name, value }) => {
  const investigationRows = [
    "Biochemistry",
    "Microbiology",
    "Serology",
    "Virology",
    "Hematology",
    "Clinical pathology/ Lab medicine",
    "Histopathology",
    "Immunohisto chemistry",
    "Cytopathology",
  ];

  const years = ["year1", "year2", "year3"];
  const types = ["opd", "ipd"];

  // Helper to generate the default empty structure for the table
  const getInitialFormData = () => {
    const initial = {};
    investigationRows.forEach((label) => {
      initial[label] = {};
      years.forEach((year) => {
        initial[label][year] = { opd: "", ipd: "" };
      });
    });
    return initial;
  };

  const { setFieldValue } = useFormikContext();

  // The component's data is now the `value` prop from Formik.
  // Provide a default structure to prevent errors if the value is initially empty.
  const formData =
    value && Object.keys(value).length > 0 ? value : getInitialFormData();

  const handleInputChange = (label, year, type, inputValue) => {
    // Create a new, deeply nested object with the updated value
    const updatedData = {
      ...formData,
      [label]: {
        ...formData[label],
        [year]: {
          ...formData[label][year],
          [type]: inputValue,
        },
      },
    };
    // Update the parent Formik state using setFieldValue
    setFieldValue(name, updatedData);
  };

  return (
    <TableContainer
      component={Paper}
      sx={{ border: "1px solid rgba(224, 224, 224, 1)", mt: 2 }}
    >
      <Table sx={{ minWidth: 700 }}>
        <TableHead>
          <TableRow>
            <TableCell
              rowSpan={2}
              sx={{
                fontWeight: "bold",
                border: "1px solid rgba(224, 224, 224, 1)",
                verticalAlign: "middle",
                width: "25%",
              }}
            >
              Laboratory Investigations
              <br />
              (No. of cases)
            </TableCell>
            {years.map((year) => (
              <TableCell
                key={year}
                colSpan={2}
                align="center"
                sx={{
                  fontWeight: "bold",
                  border: "1px solid rgba(224, 224, 224, 1)",
                }}
              >
                {year.replace("year", "Year-")}
              </TableCell>
            ))}
          </TableRow>
          <TableRow>
            {years.map((year) => (
              <React.Fragment key={year}>
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: "bold",
                    border: "1px solid rgba(224, 224, 224, 1)",
                  }}
                >
                  O.P.D
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: "bold",
                    border: "1px solid rgba(224, 224, 224, 1)",
                  }}
                >
                  I.P.D
                </TableCell>
              </React.Fragment>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {investigationRows.map((label) => (
            <TableRow key={label}>
              <TableCell
                component="th"
                scope="row"
                sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
              >
                {label}
              </TableCell>
              {years.map((year) =>
                types.map((type) => (
                  <TableCell
                    key={`${label}-${year}-${type}`}
                    sx={{
                      border: "1px solid rgba(224, 224, 224, 1)",
                      padding: "8px",
                    }}
                  >
                    <TextField
                      variant="outlined"
                      size="small"
                      fullWidth
                      // READ value from the formData object (derived from props)
                      value={formData[label]?.[year]?.[type] || ""}
                      // UPDATE the Formik state via the new handler
                      onChange={(e) =>
                        handleInputChange(label, year, type, e.target.value)
                      }
                    />
                  </TableCell>
                ))
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default LaboratoryInvestigationsTable;
