"use client";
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
import { useRouter } from "next/router";
import routes from "@/utils/routes";

const ManageIrbaTable = () => {
  const data = irbatabledata;
  const router = useRouter();

  const handleView = () => {
    router.push(routes.COORDINATOR_CLARIFICATION);
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Sr No</TableCell>
            <TableCell>ASHIE ID</TableCell>
            <TableCell>Institute Name</TableCell>
            <TableCell>Institute Name</TableCell>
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
              <TableCell>{institution.name}</TableCell>
              <TableCell>{institution.name}</TableCell>
              <TableCell>{institution.type}</TableCell>
              <TableCell>{institution.address}</TableCell>
              <TableCell>
                <Button variant="outlined" size="small" onClick={handleView}>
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
