import React, { useState } from "react";

import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";

import { useTranslation } from "react-i18next";

import PreviewExecutiveSummaryHSU from "./PreviewExecutiveSummaryHSU";
import PreviewExtendedProfileHSU from "./PreviewExtendedProfileHSU";
import PreviewProfileOfHSU from "./PreviewProfileOfHSU";
import PreviewQAFHSU from "./PreviewQAFHSU";
import PreviewStudentDetailsHSU from "./PreviewStudentDetailsHSU";

const isarSections = [
  "Profile of Health Science University",
  "Executive Summary",
  "Extended Profile",
  "Quality Attribute Framework (QAF)",
  // "Payment",
  "Student Details for Survey",
  // "Submit ISAR",
];

const ISARDashboardHSU = () => {
  const { t } = useTranslation();
  const [openDialog, setOpenDialog] = useState(false);
  const [currentSection, setCurrentSection] = useState(null);

  // Function to handle opening the dialog for a specific section
  const handleOpenDialog = (section) => {
    setCurrentSection(section);
    setOpenDialog(true);
  };

  // Function to handle closing the dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setCurrentSection(null);
  };

  const renderProfileOfHSU = () => {
    return <PreviewProfileOfHSU />;
  };

  const renderExecutiveSummaryHSU = () => {
    return <PreviewExecutiveSummaryHSU />;
  };

  const renderExtendedProfileHSU = () => {
    return <PreviewExtendedProfileHSU />;
  };

  const renderQAFHSU = () => {
    return <PreviewQAFHSU />;
  };

  // const renderPaymentHSU = () => {
  //   return <p>Payment</p>;
  // };

  const renderStudentDetailsHSU = () => {
    return <PreviewStudentDetailsHSU />;
  };

  // const renderSubmitISARHSU = () => {
  //   return <p>Successfully Submitted</p>;
  // };

  // Function to dynamically render the correct section content
  const renderSectionContent = () => {
    switch (currentSection) {
      case "Profile of Health Science University":
        return renderProfileOfHSU();
      case "Executive Summary":
        return renderExecutiveSummaryHSU();
      case "Extended Profile":
        return renderExtendedProfileHSU();
      case "Quality Attribute Framework (QAF)":
        return renderQAFHSU();
      // case "Payment":
      //   return renderPaymentHSU();
      case "Student Details for Survey":
        return renderStudentDetailsHSU();
      // case "Submit ISAR":
      //   return renderSubmitISARHSU();
      default:
        return <p>Section content not found.</p>;
    }
  };

  return (
    <Box p={2}>
      {/* Header with title */}
      <Grid container justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold">
          {t("ISAR Dashboard")}
        </Typography>
      </Grid>

      {/* Section list */}
      <Paper elevation={1} sx={{ p: 2 }}>
        {isarSections.map((section, index) => (
          <Box
            key={index}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            sx={{
              backgroundColor: "#e3e9f4",
              borderRadius: "6px",
              p: 1.5,
              mb: 1,
            }}
          >
            <Box display="flex" alignItems="center">
              <Checkbox checked />
              <Typography variant="body1" fontWeight="bold">
                {index + 1}. {t(section)}
              </Typography>
            </Box>
            <IconButton
              title="Preview"
              onClick={() => handleOpenDialog(section)}
            >
              <VisibilityIcon />
            </IconButton>
          </Box>
        ))}
      </Paper>

      {/* Dialog for preview */}
      <Dialog
        open={openDialog}
        // onClose={handleCloseDialog}
        maxWidth="md" // Makes the dialog width responsive
        fullWidth={true} // Takes full width on smaller screens
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight="bold">
              {t(currentSection)}
            </Typography>
          </Box>
          <IconButton
            onClick={handleCloseDialog}
            sx={{ position: "absolute", right: 10, top: 10 }}
            title="Close"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>{renderSectionContent()}</DialogContent>
      </Dialog>
    </Box>
  );
};

export default ISARDashboardHSU;
