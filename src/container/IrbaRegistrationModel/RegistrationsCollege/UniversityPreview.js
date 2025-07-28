import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import dayjs from "dayjs";
import EditIcon from "@mui/icons-material/Edit";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

// Helper to display a key-value pair neatly
const DataRow = ({ label, value }) => (
  <Grid
    container
    spacing={2}
    sx={{ mb: 1.5, borderBottom: "1px solid #eee", pb: 1 }}
  >
    <Grid size={{ xs: 12, md: 5 }}>
      <Typography variant="body1" sx={{ fontWeight: "bold" }}>
        {label}:
      </Typography>
    </Grid>
    <Grid size={{ xs: 12, md: 7 }}>
      <Typography variant="body1" sx={{ wordBreak: "break-word" }}>
        {value}
      </Typography>
    </Grid>
  </Grid>
);

// Helper to format values for display
const formatDisplayValue = (value, fieldType) => {
  console.log("Full file Url", value);

  if (value === null || value === undefined || value === "") return "N/A";
  if (fieldType === "file") {
    if (typeof value !== "string" || value.trim() === "") {
      return <Typography color="textSecondary">File not uploaded</Typography>;
    }
    return (
      <Button
        variant="outlined"
        size="small"
        endIcon={<OpenInNewIcon />}
        component="a"
        href={String(value)}
        target="_blank"
        rel="noopener noreferrer"
      >
        View File
      </Button>
    );
  }
  if (fieldType === "date" && dayjs(value)?.isValid())
    return dayjs(value).format("DD-MM-YYYY");
  if (fieldType === "boolean") return value ? "Yes" : "No";
  if (fieldType === "radioYesNo" || fieldType === "selectYesNo") {
    if (value === "yes") return "Yes";
    if (value === "no") return "No";
  }
  if (typeof value === "object" && value.name) return value.name; // For file objects
  // if (typeof value === 'number' && value > 100000) return `ID: ${value}`; // For file IDs
  return String(value);
};

const UniversityPreview = ({ open, onClose, values, steps, onEdit }) => {
  const handleEditClick = (event, stepIndex) => {
    event.stopPropagation();
    onEdit(stepIndex);
  };

  const previewConfig = {
    "Basic Eligibility": [
      // { key: 'doeotuFileId', label: 'Document for Establishment of University', type: 'file' },
      {
        key: "doeotuFileUrl",
        label: "Document for Establishment of University",
        type: "file",
      },
      {
        key: "doeotuDate",
        label: "Month and Year of Establishment",
        type: "date",
      },
      {
        key: "bostugrad",
        label: "Two Batches of Students Graduated",
        type: "radioYesNo",
      },
      {
        key: "startYear1",
        label: "Year of Graduation (Latest Batch)",
        type: "date",
      },
      {
        key: "startYear2",
        label: "Year of Graduation (Second Latest Batch)",
        type: "date",
      },
    ],
    "General Information": [
      { key: "universityName", label: "Name of the University" },
      { key: "aisheId", label: "AISHE ID" },
      {
        key: "aisheCertificateFileId",
        label: "AISHE Certificate",
        type: "file",
      },
      { key: "addressLine1", label: "Address Line 1" },
      { key: "addressLine2", label: "Address Line 2" },
      { key: "state", label: "State" },
      { key: "district", label: "District" },
      { key: "city", label: "City" },
      { key: "pincode", label: "Pincode" },
      { key: "location", label: "Location" },
      { key: "instiHeadName", label: "Head of Institution Name" },
      { key: "instiRegisteredEmail", label: "Registered Email" },
      { key: "website", label: "Website" },
      {
        key: "minorityStatus",
        label: "Is it a Minority Institution?",
        type: "radioYesNo",
      },
      // { key: 'minorityStatusFileId', label: 'Minority Status Certificate', type: 'file' },
      {
        key: "minorityStatusFileUrl",
        label: "Minority Status Certificate",
        type: "file",
      },
      { key: "maleStudents", label: "Male Students" },
      { key: "femaleStudents", label: "Female Students" },
      { key: "transgenderStudents", label: "Transgender Students" },
      { key: "totalStudents", label: "Total Students" },
      {
        key: "previouslyAccredited",
        label: "Previously Accredited by NAAC?",
        type: "radioYesNo",
      },
    ],
    "Academic Information": [
      {
        key: "isSRA",
        label: "Offers programs recognized by SRA?",
        type: "boolean",
      },
      // { key: 'isSRAFileId', label: 'SRA Recognition Document', type: 'file' },
      { key: "isSRAFileUrl", label: "SRA Recognition Document", type: "file" },

      {
        key: "hasRegionalCentre",
        label: "Has any recognized Off-campus/Regional Centre?",
        type: "radioYesNo",
      },
      {
        key: "section2f",
        label: "Recognized under Section 2(f) of UGC Act",
        type: "selectYesNo",
      },
      // { key: 'section2fFileId', label: 'Section 2(f) Document', type: 'file' },
      { key: "section2fFileUrl", label: "Section 2(f) Document", type: "file" },
      {
        key: "section12B",
        label: "Recognized under Section 12(B) of UGC Act",
        type: "selectYesNo",
      },
      // { key: 'section12BFileId', label: 'Section 12(B) Document', type: 'file' },
      {
        key: "section12BFileUrl",
        label: "Section 12(B) Document",
        type: "file",
      },
      {
        key: "isUniversityministry",
        label: "Under the purview of a Central/State Ministry?",
        type: "boolean",
      },
      // { key: 'isministryFileId', label: 'Ministry Jurisdiction Document', type: 'file' },
      {
        key: "isministryFileUrl",
        label: "Ministry Jurisdiction Document",
        type: "file",
      },
    ],
    "Declaration & Payment": [
      // { key: 'affidavitUgcOthrFileId', label: 'Affidavit Document', type: 'file' },
      {
        key: "affidavitUgcOthrFileUrl",
        label: "Affidavit Document",
        type: "file",
      },
      { key: "gstNumber", label: "GST Number" },
    ],
  };

  const renderStepContent = (stepName) => {
    const fields = previewConfig[stepName] || [];
    return fields.map((field) => (
      <DataRow
        key={field.key}
        label={field.label}
        value={formatDisplayValue(values[field.key], field.type)}
      />
    ));
  };

  // Special rendering for arrays of objects
  const renderAccreditationHistory = () =>
    values.previouslyAccredited === "yes" &&
    values.previouslyAccreditedYes.length > 0 && (
      <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Accreditation History
        </Typography>
        {values.previouslyAccreditedYes.map((item, index) => (
          <Box key={index} sx={{ mb: 2, p: 1, borderBottom: "1px solid #ddd" }}>
            <DataRow
              label={`Cycle ${item.cycle || index + 1} Grade`}
              value={item.grade || "N/A"}
            />
            <DataRow label="CGPA" value={item.cgpa || "N/A"} />
            <DataRow
              label="Date of Declaration"
              value={formatDisplayValue(item.declarationDate, "date")}
            />
          </Box>
        ))}
      </Box>
    );

  return (
    <Dialog open={open} fullWidth maxWidth="lg">
      <DialogTitle>Form Preview</DialogTitle>
      <DialogContent dividers>
        {steps.map((stepName, index) => (
          <Accordion key={index} defaultExpanded={index === 0}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">{stepName}</Typography>
              <Button
                variant="text"
                size="small"
                startIcon={<EditIcon />}
                onClick={(event) => handleEditClick(event, index)}
                sx={{ mr: 2, ml: "auto" }}
              >
                Edit
              </Button>
            </AccordionSummary>
            <AccordionDetails>
              {renderStepContent(stepName)}
              {/* Special case rendering for complex fields like arrays */}
              {stepName === "General Information" &&
                renderAccreditationHistory()}
            </AccordionDetails>
          </Accordion>
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UniversityPreview;
