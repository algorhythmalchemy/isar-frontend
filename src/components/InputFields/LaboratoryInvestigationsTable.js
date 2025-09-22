import React, { useState } from "react";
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
  Box,
} from "@mui/material";

const LaboratoryInvestigationsTable = () => {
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

  // Initial form data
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

  const [formData, setFormData] = useState(getInitialFormData());

  const handleInputChange = (label, year, type, value) => {
    setFormData((prev) => ({
      ...prev,
      [label]: {
        ...prev[label],
        [year]: {
          ...prev[label][year],
          [type]: value,
        },
      },
    }));
  };

  return (
    <>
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
                        value={formData[label][year][type]}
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

      {/* JSON Preview */}
      {/* <Box mt={2} p={2} component={Paper}>
        <Typography variant="h6" gutterBottom>
          LaboratoryInvestigationsTable (JSON):
        </Typography>
        <pre style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
          {JSON.stringify(formData, null, 2)}
        </pre>
      </Box> */}
    </>
  );
};

export default LaboratoryInvestigationsTable;
