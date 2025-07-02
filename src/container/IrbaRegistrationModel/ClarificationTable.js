import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Box,
} from "@mui/material";

const ClarificationTable = ({
  data = [],
  onClarify = () => {},
  onView = () => {},
  onReopen = () => {},
}) => {
  const renderActionButton = (row) => {
    switch (row.status) {
      case "clarification_created":
        return (
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={() => onClarify(row)}
          >
            Clarify
          </Button>
        );
      case "clarification_closed":
        return (
          <Button
            variant="outlined"
            color="secondary"
            size="small"
            onClick={() => onView(row)}
          >
            View
          </Button>
        );
      case "clarification_resolved":
        return (
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => onReopen(row)}
          >
            Reopen
          </Button>
        );
      default:
        return <Typography variant="body2">—</Typography>;
    }
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>
              <strong>No.</strong>
            </TableCell>
            <TableCell>
              <strong>Status</strong>
            </TableCell>
            <TableCell>
              <strong>Created At</strong>
            </TableCell>
            <TableCell>
              <strong>Updated At</strong>
            </TableCell>
            <TableCell>
              <strong>Actions</strong>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.length > 0 &&
            data.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.number}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.createdAt}</TableCell>
                <TableCell>{row.updatedAt}</TableCell>
                <TableCell>{renderActionButton(row)}</TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ClarificationTable;
