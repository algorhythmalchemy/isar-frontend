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

const HospitalDataTable = () => {
  const tableRows = [
    { type: "standard", label: "O.P.D. attendance" },
    { type: "standard", label: "Casualty attendance" },
    { type: "standard", label: "No. of admissions" },
    { type: "standard", label: "No. of discharges" },
    { type: "standard", label: "Bed occupancy%" },
    { type: "standard", label: "No. of Medico-legal cases" },
    { type: "standard", label: "No. of Births" },
    { type: "standard", label: "No. of Deaths" },
    { type: "standard", label: "Operative Work" },
    { type: "standard", label: "No. of major surgical operations" },
    { type: "standard", label: "No. of minor/day-care surgical procedures" },
    { type: "standard", label: "No. of normal deliveries" },
    { type: "standard", label: "No. of caesarian sections" },
    {
      type: "subheading_header",
      label: "Radiological Investigations (No. of cases)",
    },
    { type: "subheading_input", label: "X-ray" },
    { type: "subheading_input", label: "Ultrasonography" },
    { type: "subheading_input", label: "Contrast X-rays" },
    { type: "subheading_input", label: "C.T. Scans" },
    { type: "subheading_input", label: "MRI" },
    { type: "subheading_input", label: "Angiography" },
  ];

  // Initialize form data state
  const [formData, setFormData] = useState(() => {
    const initialData = {};
    tableRows.forEach((row) => {
      if (row.type === "standard") {
        initialData[row.label] = { year1: "", year2: "", year3: "" };
      } else if (row.type === "subheading_input") {
        initialData[row.label] = {
          year1: { opd: "", ipd: "" },
          year2: { opd: "", ipd: "" },
          year3: { opd: "", ipd: "" },
        };
      }
    });
    return initialData;
  });

  // Handlers for updating state on input changes
  const handleStandardChange = (label, year, value) => {
    setFormData((prev) => ({
      ...prev,
      [label]: { ...prev[label], [year]: value },
    }));
  };

  const handleSubheadingChange = (label, year, type, value) => {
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

  // Reusable Double Input Cell for subheading_input rows
  const DoubleInputCell = ({ label, year }) => (
    <TableCell
      sx={{ border: "1px solid rgba(224, 224, 224, 1)", padding: "8px" }}
    >
      <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
        <TextField
          variant="outlined"
          size="small"
          fullWidth
          placeholder="O.P.D"
          value={formData[label]?.[year]?.opd || ""}
          onChange={(e) =>
            handleSubheadingChange(label, year, "opd", e.target.value)
          }
        />
        <TextField
          variant="outlined"
          size="small"
          fullWidth
          placeholder="I.P.D"
          value={formData[label]?.[year]?.ipd || ""}
          onChange={(e) =>
            handleSubheadingChange(label, year, "ipd", e.target.value)
          }
        />
      </Box>
    </TableCell>
  );

  // SubHeaderCell component for Radiological Investigations header
  const SubHeaderCell = () => (
    <TableCell sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: "bold" }}>
          O.P.D
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: "bold" }}>
          I.P.D
        </Typography>
      </Box>
    </TableCell>
  );

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
      >
        <Table sx={{ minWidth: 700 }} aria-label="hospital statistics table">
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  border: "1px solid rgba(224, 224, 224, 1)",
                  width: "30%",
                }}
              >
                Item
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  border: "1px solid rgba(224, 224, 224, 1)",
                }}
              >
                Year-1
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  border: "1px solid rgba(224, 224, 224, 1)",
                }}
              >
                Year-2
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  border: "1px solid rgba(224, 224, 224, 1)",
                }}
              >
                Year-3
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tableRows.map((row) => (
              <TableRow key={row.label}>
                <TableCell
                  component="th"
                  scope="row"
                  sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
                >
                  {row.label}
                </TableCell>

                {row.type === "standard" && (
                  <>
                    {["year1", "year2", "year3"].map((year) => (
                      <TableCell
                        key={year}
                        sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
                      >
                        <TextField
                          variant="outlined"
                          size="small"
                          fullWidth
                          value={formData[row.label]?.[year] || ""}
                          onChange={(e) =>
                            handleStandardChange(
                              row.label,
                              year,
                              e.target.value
                            )
                          }
                        />
                      </TableCell>
                    ))}
                  </>
                )}

                {row.type === "heading" && (
                  <>
                    <TableCell
                      sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
                    />
                    <TableCell
                      sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
                    />
                    <TableCell
                      sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
                    />
                  </>
                )}

                {row.type === "subheading_header" && (
                  <>
                    <SubHeaderCell />
                    <SubHeaderCell />
                    <SubHeaderCell />
                  </>
                )}

                {row.type === "subheading_input" && (
                  <>
                    <DoubleInputCell label={row.label} year="year1" />
                    <DoubleInputCell label={row.label} year="year2" />
                    <DoubleInputCell label={row.label} year="year3" />
                  </>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Display JSON below the table */}
      {/* <Box mt={2} p={2} component={Paper}>
        <Typography variant="h6" gutterBottom>
          HospitalDataTable (JSON):
        </Typography>
        <pre style={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}>
          {JSON.stringify(formData, null, 2)}
        </pre>
      </Box> */}
    </>
  );
};

export default HospitalDataTable;
