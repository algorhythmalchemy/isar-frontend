"use client"
import React from "react";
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
} from "@mui/material";
import { irbatabledata } from "../Dashboard/data";

const ManageIrbaTable = () => {
  const data = irbatabledata;
  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
     
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Sr No</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Address</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((institution, index) => (
            <TableRow key={institution.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{institution.name}</TableCell>
              <TableCell>{institution.type}</TableCell>
              <TableCell>{institution.address}</TableCell>
              <TableCell>
                <Button variant="outlined" size="small">
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ManageIrbaTable;
