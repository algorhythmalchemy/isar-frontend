"use client";
import React, { useState } from "react";
import { Box, Typography, Container } from "@mui/material";
import { getVariantConfig } from "./utils/configLoader";
import { useFormState } from "./hooks/useFormState";
import { useFormSubmission } from "./hooks/useFormSubmission";
import AttributeSection from "./components/AttributeSection";

const ScoreManagementForm = ({
  institutionCategory,
  collegeTypeId,
  collegeTypeName,
}) => {
  const [openSection, setOpenSection] = useState(null);
  const config = getVariantConfig(institutionCategory, collegeTypeId);
  const { formData, updateField, fieldErrors } = useFormState(config);
  const { submitAttribute, sectionStatus } = useFormSubmission(
    config,
    formData,
    institutionCategory,
    collegeTypeId,
  );

  const groupedSections = config.sections.reduce((acc, section) => {
    if (!acc[section.group]) acc[section.group] = [];
    acc[section.group].push(section);
    return acc;
  }, {});

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Attributes of Quality (AoQ)
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {institutionCategory} - {collegeTypeName}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {Object.entries(groupedSections).map(([groupLabel, groupSections]) => (
          <Box key={groupLabel}>
            <Typography
              variant="subtitle1"
              sx={{ mb: 1, fontWeight: 700, color: "text.secondary" }}
            >
              {groupLabel}
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {groupSections.map((section) => (
                <AttributeSection
                  key={section.id}
                  section={section}
                  formData={formData}
                  updateField={updateField}
                  fieldErrors={fieldErrors}
                  onSubmit={submitAttribute}
                  sectionStatus={sectionStatus}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Container>
  );
};

export default ScoreManagementForm;
