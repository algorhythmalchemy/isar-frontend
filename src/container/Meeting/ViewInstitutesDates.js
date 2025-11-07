"use client";
import React, { useState } from "react";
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";

const ViewInstitutesDates = () => {
  // Dummy data
  const [rows, setRows] = useState([
    {
      institute: "ABC Institute of Technology",
      ashiedId: "ASH12345",
      finalmeetingdate: "2025-11-10",
      ort1: "121212121",
      ort2: "121212121",
      ort3: "121212121",
    },
    {
      institute: "XYZ College of Engineering",
      ashiedId: "ASH67890",
      finalmeetingdate: "2025-11-12",
      ort1: "121212121",
      ort2: "121212121",
      ort3: "121212121",
    },
    {
      institute: "Global University",
      ashiedId: "ASH54321",
      finalmeetingdate: "2025-11-09",
      ort1: "121212121",
      ort2: "121212121",
      ort3: "121212121",
    },
  ]);

  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleOpen = (row) => {
    setSelectedRow({ ...row }); // clone data
    setOpen(true);
    setIsEditing(false);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedRow(null);
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // Save (update) logic
      setRows((prev) =>
        prev.map((r) =>
          r.ashiedId === selectedRow.ashiedId ? selectedRow : r
        )
      );
       setOpen(false)
    }
    setIsEditing(!isEditing);
   
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedRow((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={600} mb={3}>
        Institute Meeting Dates
      </Typography>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell sx={{ fontWeight: 600 }}>Institute</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>ASHIED ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Final Meeting Date</TableCell>
              {/* <TableCell sx={{ fontWeight: 600 }}>ORT1</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>ORT2</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>ORT3</TableCell> */}
              <TableCell sx={{ fontWeight: 600}} >Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index} hover>
                <TableCell>{row.institute}</TableCell>
                <TableCell>{row.ashiedId}</TableCell>
                <TableCell>{row.finalmeetingdate}</TableCell>
                {/*<TableCell>{row.ort1}</TableCell>
                <TableCell>{row.ort2}</TableCell>
                <TableCell>{row.ort3}</TableCell>*/}
                <TableCell>
                  <Box display={"flex"} gap={2}>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => handleOpen(row)}
                  >
                    View / Edit
                  </Button>
                   <Button
                    size="small"
                    variant="outlined"
                  >
                   Join Meeting
                  </Button>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight={600}>
          {selectedRow?.institute} — Details
        </DialogTitle>

        <DialogContent dividers>
          {selectedRow && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
              <TextField
                label="ASHIED ID"
                value={selectedRow.ashiedId}
                InputProps={{ readOnly: true }}
                fullWidth
              />
              <TextField
                label="Final Meeting Date"
                name="finalmeetingdate"
                type="date"
                value={selectedRow.finalmeetingdate}
                onChange={handleChange}
                InputProps={{ readOnly: !isEditing }}
                fullWidth
              />
              {/* <TextField
                label="ORT1"
                name="ort1"
                type="text"
                value={selectedRow.ort1}
                onChange={handleChange}
                InputProps={{ readOnly: !isEditing }}
                fullWidth
              />
              <TextField
                label="ORT2"
                name="ort2"
                type="text"
                value={selectedRow.ort2}
                onChange={handleChange}
                InputProps={{ readOnly: !isEditing }}
                fullWidth
              />
              <TextField
                label="ORT3"
                name="ort3"
                type="text"
                value={selectedRow.ort3}
                onChange={handleChange}
                InputProps={{ readOnly: !isEditing }}
                fullWidth
              /> */}
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Close
          </Button>
          <Button
            onClick={handleEditToggle}
            variant="contained"
            color={isEditing ? "success" : "primary"}
          >
            {isEditing ? "Update" : "Edit"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ViewInstitutesDates;
