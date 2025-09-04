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
  Box,
  IconButton,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DialogContentText from "@mui/material/DialogContentText";
import { useTranslation } from "react-i18next";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function CrudTable({
  columns = [],
  data = [],
  onCreate,
  onUpdate,
  onDelete,
  formSteps = [],
}) {
  const { t } = useTranslation();
  const [openDialog, setOpenDialog] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [confirmationDialogOpen, setConfirmationDialogOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState(null);

  const handleOpen = (row = null) => {
    if (row) {
      setEditingRow(row);
      setFormData(row);
    } else {
      setEditingRow(null);
      setFormData({});
    }
    setErrors({});
    setCurrentStep(0);
    setOpenDialog(true);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateStep = async () => {
    try {
      await formSteps[currentStep].validationSchema.validate(formData, {
        abortEarly: false,
      });
      setErrors({});
      return true;
    } catch (err) {
      const validationErrors = {};
      err.inner?.forEach((e) => {
        validationErrors[e.path] = e.message;
      });
      setErrors(validationErrors);
      return false;
    }
  };

  const handleNextOrSubmit = async () => {
    const isValid = await validateStep();
    if (!isValid) return;

    if (currentStep < formSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      if (editingRow) {
        await onUpdate?.(formData);
      } else {
        await onCreate?.(formData);
      }
      handleCloseAll();
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleCloseAll = () => {
    setOpenDialog(false);
    setEditingRow(null);
    setFormData({});
    setCurrentStep(0);
    setErrors({});
  };

  const handleDeleteWithConfirmation = (row) => {
    setRowToDelete(row);
    setConfirmationDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (rowToDelete) {
      await onDelete?.(rowToDelete);
    }
    setConfirmationDialogOpen(false);
  };

  return (
    <>
      {/* Add Button */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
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
                  key={col.field}
                  sx={{
                    color: "white",
                    borderRight: 1,
                    borderColor: "divider",
                  }}
                >
                  {col.headerName}
                </TableCell>
              ))}
              <TableCell sx={{ color: "white" }}>{t("Actions")}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.categoryId || row.id}>
                {columns.map((col) => (
                  <TableCell key={col.field}>
                    {row[col.field] !== undefined ? row[col.field] : "null"}
                  </TableCell>
                ))}
                <TableCell>
                  <IconButton
                    onClick={() => handleOpen(row)}
                    color="primary"
                    size="small"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    onClick={() => handleDeleteWithConfirmation(row)}
                    color="error"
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

      {/* Form Dialog */}
      <Dialog
        open={openDialog}
        onClose={(event, reason) => {
          // Prevent closing on backdrop click or Escape
          if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
            handleCloseAll();
          }
        }}
        fullWidth
        maxWidth="sm"
        disableEscapeKeyDown
      >
        <DialogTitle>
          {editingRow ? t("Edit Entry") : t("Add Entry")} -{" "}
          {formSteps[currentStep]?.title}
        </DialogTitle>
        <DialogContent>
          {formSteps[currentStep]?.render({
            values: formData,
            handleChange,
            errors,
          })}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseAll}>{t("Cancel")}</Button>
          {currentStep > 0 && (
            <Button onClick={handlePrevStep}>{t("Back")}</Button>
          )}
          <Button onClick={handleNextOrSubmit} variant="contained">
            {currentStep === formSteps.length - 1 ? t("Submit") : t("Next")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmationDialogOpen}
        onClose={(event, reason) => {
          if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
            setConfirmationDialogOpen(false);
          }
        }}
        disableEscapeKeyDown
      >
        <DialogTitle>{t("Confirmation")}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {t("Are you sure you want to delete this entry?")}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setConfirmationDialogOpen(false)}
            color="error"
          >
            {t("Cancel")}
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            variant="contained"
            color="success"
          >
            {t("Delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
