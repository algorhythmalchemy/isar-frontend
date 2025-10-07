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
  Box,
} from "@mui/material";
import { useFormikContext } from "formik";

const HospitalDataTable = ({ name, value }) => {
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

  // Helper function to generate the initial empty state structure
  const getInitialData = () => {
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
  };

  const { setFieldValue } = useFormikContext();

  // The component's data is now the `value` prop.
  // We ensure it's not null/undefined by providing a default structure.
  const formData =
    value && Object.keys(value).length > 0 ? value : getInitialData();

  // Handlers for updating state on input changes
  const handleStandardChange = (label, year, inputValue) => {
    // Create a new object with the updated value
    const updatedData = {
      ...formData,
      [label]: { ...formData[label], [year]: inputValue },
    };
    // Update the parent Formik state using setFieldValue
    setFieldValue(name, updatedData);
  };

  const handleSubheadingChange = (label, year, type, inputValue) => {
    // Create a deep copy to update nested properties correctly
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
    // Update the parent Formik state
    setFieldValue(name, updatedData);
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
                2024-25
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  border: "1px solid rgba(224, 224, 224, 1)",
                }}
              >
                2023-24
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  border: "1px solid rgba(224, 224, 224, 1)",
                }}
              >
                2022-23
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
                    {["2024-25", "2023-24", "2022-23"].map((year) => (
                      <TableCell
                        key={year}
                        sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
                      >
                        <TextField
                          variant="outlined"
                          size="small"
                          fullWidth
                          value={formData[row.label]?.[year] || ""}
                          placeholder={`${year}`}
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
    </>
  );
};

export default HospitalDataTable;
