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
  Container,
} from "@mui/material";
import DashboardMeetings from "./DashboardMeeting";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { BiSolidEdit } from "react-icons/bi";
import { MdOutlineRemoveRedEye } from "react-icons/md";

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
        prev.map((r) => (r.ashiedId === selectedRow.ashiedId ? selectedRow : r))
      );
      setOpen(false);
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
    <Container maxWidth="xl">
      <Typography variant="h5" fontWeight={600} mb={3}>
        Institute Meeting Dates
      </Typography>
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow
              sx={{ backgroundColor: "#f5f5f5", "& th": { fontWeight: 700 } }}
            >
              <TableCell>Institute</TableCell>
              <TableCell>ASHIED ID</TableCell>
              <TableCell>Final Meeting Date</TableCell>
              {/* <TableCell>ORT1</TableCell>
              <TableCell>ORT2</TableCell>
              <TableCell>ORT3</TableCell> */}
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index} sx={{ "& td": { fontWeight: 600 } }}>
                <TableCell>{row.institute}</TableCell>
                <TableCell>{row.ashiedId}</TableCell>
                <TableCell>{row.finalmeetingdate}</TableCell>
                {/*<TableCell>{row.ort1}</TableCell>
                <TableCell>{row.ort2}</TableCell>
                <TableCell>{row.ort3}</TableCell>*/}
                <TableCell>
                  <Box display="flex" alignItems="center" gap={2}>
                    {/* Eye + Divider + Edit */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.2,
                        color: "#0A1D4D",
                        fontSize: 22,
                      }}
                    >
                      <MdOutlineRemoveRedEye
                        size={22}
                        cursor="pointer"
                        onClick={() => handleOpen(row)}
                      />

                      {/* Vertical Divider */}
                      <Box
                        sx={{
                          width: "1px",
                          height: "18px",
                          backgroundColor: "#0A1D4D",
                          opacity: 0.5,
                        }}
                      />

                      <BiSolidEdit
                        size={22}
                        cursor="pointer"
                        onClick={() => handleOpen(row)}
                      />
                    </Box>

                    {/* Join Meeting Button */}
                    <Button
                      size="small"
                      variant="outlined"
                      disabled
                      sx={{
                        borderColor: "#0A1D4D",
                        color: "#0A1D4D",
                        textTransform: "none",
                        fontWeight: 600,
                        borderRadius: "6px",
                        px: 2,
                      }}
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
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
            >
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
    </Container>
  );
};

export default ViewInstitutesDates;
