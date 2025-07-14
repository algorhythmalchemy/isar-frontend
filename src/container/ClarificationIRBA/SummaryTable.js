import React from "react";
import Grid from "@mui/system/Grid";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  TableContainer,
  Typography,
} from "@mui/material";
import { useSelector } from "react-redux";

const dummyData = [
  {
    id: 1,
    field: "College Name",
    clarificationMessage: "Please provide the updated name",
    heiResponse: "Name updated to 'ABC College of Engineering'",
  },
  {
    id: 2,
    field: "Establishment Year",
    clarificationMessage: "Mismatch in documents",
    heiResponse: "Corrected year to 1998",
  },
  {
    id: 3,
    field: "Affiliation Status",
    clarificationMessage: "Status not clear",
    heiResponse: "Affiliated to XYZ University",
  },
];

const SummaryTable = ({ onViewDetails = () => {} }) => {
  const { number: clarificationVer } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  return (
    <Grid container spacing={2} justifyContent={"center"}>
      <Grid size={12}>
        <Typography variant="h6" gutterBottom>
          Clarification Summary
        </Typography>
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Sr.</strong>
                </TableCell>
                <TableCell>
                  <strong> Field</strong>
                </TableCell>
                <TableCell>
                  <strong> Clarification Message</strong>
                </TableCell>
                <TableCell>
                  <strong>HEI Response</strong>
                </TableCell>
                <TableCell>
                  <strong>Action</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dummyData.map((row, index) => (
                <TableRow key={row.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{row.field}</TableCell>
                  <TableCell>{row.clarificationMessage}</TableCell>
                  <TableCell>{row.heiResponse}</TableCell>
                  <TableCell>
                    <Button
                      onClick={onViewDetails}
                      variant="outlined"
                      size="small"
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
};

export default SummaryTable;
