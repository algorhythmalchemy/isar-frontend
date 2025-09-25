// src/components/InputFields/SportsParticipationTable.js
import React from "react";
import { useFormikContext } from "formik";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";

const SportsParticipationTable = ({
  name = "form6SportsParticipationTable",
}) => {
  const { values, setFieldValue } = useFormikContext();

  const levels = [
    {
      key: "interCollegiate",
      label: "Inter-Collegiate (University)/ District",
    },
    { key: "state", label: "State" },
    { key: "regional", label: "Regional" },
    { key: "national", label: "National" },
  ];
  const years = ["year1", "year2", "year3"];
  const yearLabels = ["Year-1", "Year-2", "Year-3"];

  // helper to read value safely
  const getCellValue = (levelKey, yearKey) =>
    (values?.[name]?.[levelKey]?.[yearKey] ?? "") + ""; // ensure string for input

  const handleChange = (levelKey, yearKey) => (e) => {
    // ensure we keep other values intact
    const current = values?.[name] || {};
    const levelObj = { ...(current[levelKey] || {}) };
    levelObj[yearKey] = e.target.value;
    setFieldValue(name, { ...current, [levelKey]: levelObj });
  };

  return (
    <TableContainer component={Paper} variant="outlined" sx={{ my: 2 }}>
      <Table sx={{ minWidth: 650 }} aria-label="sports participation table">
        <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
          <TableRow>
            <TableCell sx={{ fontWeight: "bold" }} />
            {levels.map((level) => (
              <TableCell
                key={level.key}
                align="center"
                sx={{ fontWeight: "bold" }}
              >
                {level.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {years.map((yearKey, rowIndex) => (
            <TableRow key={yearKey}>
              <TableCell component="th" scope="row">
                {yearLabels[rowIndex]}
              </TableCell>

              {levels.map((level) => (
                <TableCell key={`${level.key}-${yearKey}`} align="center">
                  <TextField
                    value={getCellValue(level.key, yearKey)}
                    onChange={handleChange(level.key, yearKey)}
                    variant="outlined"
                    size="small"
                    inputProps={{
                      inputMode: "numeric",
                      pattern: "[0-9]*",
                      style: { textAlign: "center" },
                    }}
                    placeholder="0"
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* optional error display */}
      {false /* if you have validation, render errors here */}
    </TableContainer>
  );
};

export default SportsParticipationTable;
