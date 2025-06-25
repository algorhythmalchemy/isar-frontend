import React from "react";
import { Box, Paper, Typography, IconButton } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import VisibilityIcon from "@mui/icons-material/Visibility";

const RegistrationStepsView = ({ steps }) => (
  <>
    <Typography variant="h5" gutterBottom>
      Registration
    </Typography>
    <Box sx={{ mt: 3 }}>
      {steps.map((step) => (
        <Paper
          key={step.id}
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
            bgcolor: "#eef2f6",
            border: "1px solid #dfe3e8",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <CheckCircleIcon color="success" />
            <Typography
              variant="subtitle1"
              fontWeight="bold"
            >{`${step.id}. ${step.title}`}</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography
              variant="body2"
              color="text.secondary"
            >{`No.of question Answered: ${step.answered}/${step.total}`}</Typography>
            <IconButton
              size="small"
              sx={{
                bgcolor: "#42a5f5",
                color: "white",
                "&:hover": { bgcolor: "#1976d2" },
              }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Box>
        </Paper>
      ))}
    </Box>
  </>
);

export default RegistrationStepsView;
