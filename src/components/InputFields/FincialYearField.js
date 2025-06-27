import {
  Table,
  TableHead,
  TableRow,
  TableContainer,
  TableCell,
  TableBody,
  TextField,
  Paper,
} from "@mui/material";
import React from "react";

function FincialYearField({ data }) {
  return (
    <TableContainer component={Paper} elevation={0} sx={{ boxShadow: "none" }}>
      <Table
        sx={{
          // remove all cell borders
          "& th, & td": {
            borderBottom: "none",
          },
          // optional: remove container outline
          border: 0,
        }}
      >
        <TableHead>
          <TableRow>
            <TableCell>Financial Year</TableCell>
            <TableCell>Year-1</TableCell>
            <TableCell>Year-2</TableCell>
            <TableCell>Year-3</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>
              Total revenueexpenditure excluding salary (INR in Lakhs)
            </TableCell>
            <TableCell>
              <TextField
                type="number"
                variant="outlined"
                InputLabelProps={{
                  shrink: true, // keeps the label always above the input
                }}
                inputProps={{
                  inputMode: "numeric",
                  pattern: "[0-9]*",
                  maxLength: 5,
                }}
              />
            </TableCell>
            <TableCell>
              <TextField
                type="number"
                variant="outlined"
                InputLabelProps={{
                  shrink: true, // keeps the label always above the input
                }}
                inputProps={{
                  inputMode: "numeric",
                  pattern: "[0-9]*",
                  maxLength: 5,
                }}
              />
            </TableCell>
            <TableCell>
              <TextField
                type="number"
                variant="outlined"
                InputLabelProps={{
                  shrink: true, // keeps the label always above the input
                }}
                inputProps={{
                  inputMode: "numeric",
                  pattern: "[0-9]*",
                  maxLength: 5,
                }}
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default FincialYearField;
