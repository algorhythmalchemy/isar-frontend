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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslation } from "react-i18next";

export default function CrudTable({
  columns = [],
  data = [],
  onCreate,
  onUpdate,
  onDelete,
}) {
  const [openStep1, setOpenStep1] = useState(false);
  const [openStep2, setOpenStep2] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    lowPriorityTime: "",
    mediumPriorityTime: "",
    highPriorityTime: "",
    urgentPriorityTime: "",
  });

  const handleOpen = (row = null) => {
    if (row) {
      setFormData({ ...row });
      setEditingRow(row);
    } else {
      setFormData({
        name: "",
        description: "",
        lowPriorityTime: "",
        mediumPriorityTime: "",
        highPriorityTime: "",
        urgentPriorityTime: "",
      });
      setEditingRow(null);
    }
    setOpenStep1(true);
  };

  const handleCloseAll = () => {
    setOpenStep1(false);
    setOpenStep2(false);
    setEditingRow(null);
    setFormData({});
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleStep1Submit = () => {
    setOpenStep1(false);
    setOpenStep2(true);
  };

  const handleFinalSubmit = () => {
    if (editingRow) {
      onUpdate?.(formData);
    } else {
      onCreate?.(formData);
    }
    handleCloseAll();
  };

  return (
    <>
      {/* Add Button */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          mb: 2,
        }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={() => handleOpen()}
        >
          {t("+ Add New")}
        </Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "primary.main" }}>
              {columns.map((col) => (
                <TableCell
                  sx={{
                    color: "white",
                    borderRight: 1,
                    borderColor: "divider",
                  }}
                  key={col.field}
                >
                  {col.headerName}
                </TableCell>
              ))}
              <TableCell
                sx={{
                  color: "white",
                  borderRight: 1,
                  borderColor: "divider",
                }}
              >
                {t("Actions")}
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((row) => (
              <TableRow key={row.id}>
                {columns.map((col) => (
                  <TableCell key={col.field}>{row[col.field]}</TableCell>
                ))}
                <TableCell>
                  <IconButton
                    aria-label="edit"
                    color="primary"
                    onClick={() => handleOpen(row)}
                    size="small"
                    sx={{ mr: 1 }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    aria-label="delete"
                    color="error"
                    onClick={() => onDelete?.(row)}
                    size="small"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Step 1 Dialog */}
      <Dialog open={openStep1} onClose={handleCloseAll}>
        <DialogTitle>{editingRow ? "Edit Entry" : "Add Entry"}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Name"
            fullWidth
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseAll}>{t("Cancel")}</Button>
          <Button onClick={handleStep1Submit} variant="contained">
            {editingRow ? "Update & Next" : "Next"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Step 2 Dialog */}
      <Dialog open={openStep2} onClose={handleCloseAll}>
        <DialogTitle>{t("Set Priority Times")}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Low Priority Time"
            fullWidth
            value={formData.lowPriorityTime}
            onChange={(e) => handleChange("lowPriorityTime", e.target.value)}
          />
          <TextField
            margin="dense"
            label="Medium Priority Time"
            fullWidth
            value={formData.mediumPriorityTime}
            onChange={(e) => handleChange("mediumPriorityTime", e.target.value)}
          />
          <TextField
            margin="dense"
            label="High Priority Time"
            fullWidth
            value={formData.highPriorityTime}
            onChange={(e) => handleChange("highPriorityTime", e.target.value)}
          />
          <TextField
            margin="dense"
            label="Urgent Priority Time"
            fullWidth
            value={formData.urgentPriorityTime}
            onChange={(e) => handleChange("urgentPriorityTime", e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseAll}>{t("Cancel")}</Button>
          <Button onClick={handleFinalSubmit} variant="contained">
            {editingRow ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
