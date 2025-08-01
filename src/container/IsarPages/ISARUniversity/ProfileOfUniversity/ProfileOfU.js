import React from "react";

import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import VisibilityIcon from "@mui/icons-material/Visibility";
import { useTranslation } from "react-i18next";

const profileSections = [
  { title: "Basic_Eligibility", answered: 1, total: 1 },
  { title: "General_Details", answered: 2, total: 2 },
  { title: "Acadamic_Details", answered: 8, total: 8 },
  { title: "Declaration_Payment", answered: 8, total: 8 },
];

const ProfileOfU = () => {
  const { t } = useTranslation();
  return (
    <Box p={2}>
      {/* Section Header */}
      <Typography variant="h6" fontWeight="bold" color="text.secondary" mb={2}>
        {t("isar_profile")}
      </Typography>

      {/* Section List */}
      {profileSections.map((section, index) => (
        <Paper
          key={index}
          elevation={1}
          sx={{
            mb: 2,
            p: 1.5,
            backgroundColor: "#e3e9f4",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box display="flex" alignItems="center">
            <Checkbox checked />
            <Typography variant="body1" fontWeight="bold" color="primary">
              {index + 1}. {t(section.title)}
            </Typography>
          </Box>

          <Grid container alignItems="center" justifyContent="flex-end">
            <Typography variant="body2" color="text.secondary" mr={1}>
              {t("No.of question Answered")}: {section.answered}/{section.total}
            </Typography>
            <IconButton>
              <VisibilityIcon />
            </IconButton>
          </Grid>
        </Paper>
      ))}
    </Box>
  );
};

export default ProfileOfU;
