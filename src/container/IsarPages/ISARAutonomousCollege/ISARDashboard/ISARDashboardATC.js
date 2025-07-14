import React from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import VisibilityIcon from "@mui/icons-material/Visibility";

const isarSections = [
  "Profile of Autonomous College",
  "Executive Summary",
  "Extended Profile",
  "Quality Attribute Framework (QAF)",
  "Payment",
  "Student Details for Survey",
  "Submit ISAR",
];

const ISARDashboardATC = () => {
  return (
    <Box p={2}>
      {/* Header with title */}
      <Grid container justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold">
          ISAR Dashboard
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
                {index + 1}. {section}
              </Typography>
            </Box>
            <IconButton>
              <VisibilityIcon />
            </IconButton>
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default ISARDashboardATC;
