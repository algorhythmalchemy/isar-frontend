"use client";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Container,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Paper,
} from "@mui/material";
import { INSTITUTION_CATEGORIES, COLLEGE_TYPES } from "./constants";
import ScoreManagementForm from "./ScoreManagementForm";

const ScoreManagement = () => {
  const [selectedInstitution, setSelectedInstitution] = useState("");
  const [selectedCollegeType, setSelectedCollegeType] = useState("");

  const handleInstitutionChange = (event) => {
    const value = event.target.value;
    setSelectedInstitution(value);
    setSelectedCollegeType("");
  };

  const handleCollegeTypeChange = (event) => {
    setSelectedCollegeType(event.target.value);
  };

  const availableCollegeTypes = selectedInstitution
    ? COLLEGE_TYPES[selectedInstitution] || []
    : [];

  const selectedCollegeTypeName =
    availableCollegeTypes.find((type) => type.id === selectedCollegeType)
      ?.name || "";

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3 }}>
        Score Management
      </Typography>

      <Paper
        elevation={1}
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "#dfe3e8",
          backgroundColor: "#f9fafb",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <FormControl fullWidth sx={{ maxWidth: 400 }}>
            <InputLabel id="institution-category-label">
              Select Institution Category
            </InputLabel>
            <Select
              labelId="institution-category-label"
              id="institution-category-select"
              value={selectedInstitution}
              label="Select Institution Category"
              onChange={handleInstitutionChange}
              sx={{
                borderRadius: "10px",
                backgroundColor: "#fff",
              }}
            >
              <MenuItem value={INSTITUTION_CATEGORIES.UNIVERSITY}>
                {INSTITUTION_CATEGORIES.UNIVERSITY}
              </MenuItem>
              <MenuItem value={INSTITUTION_CATEGORIES.AFFILIATED}>
                {INSTITUTION_CATEGORIES.AFFILIATED}
              </MenuItem>
              <MenuItem value={INSTITUTION_CATEGORIES.AUTONOMOUS}>
                {INSTITUTION_CATEGORIES.AUTONOMOUS}
              </MenuItem>
            </Select>
          </FormControl>

          {selectedInstitution && (
            <FormControl fullWidth sx={{ maxWidth: 400 }}>
              <InputLabel id="college-type-label">
                Select College Type
              </InputLabel>
              <Select
                labelId="college-type-label"
                id="college-type-select"
                value={selectedCollegeType}
                label="Select College Type"
                onChange={handleCollegeTypeChange}
                sx={{
                  borderRadius: "10px",
                  backgroundColor: "#fff",
                }}
              >
                {availableCollegeTypes.map((type) => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          {selectedInstitution && selectedCollegeType && (
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                backgroundColor: "#e6f4ea",
                border: "1px solid #c6e9d4",
              }}
            >
              <Typography variant="body2" color="#1e7e34" fontWeight={600}>
                Selected: {selectedInstitution} - {selectedCollegeTypeName}
              </Typography>
            </Box>
          )}
        </Box>
      </Paper>

      {selectedInstitution && selectedCollegeType ? (
        <ScoreManagementForm
          institutionCategory={selectedInstitution}
          collegeTypeId={selectedCollegeType}
          collegeTypeName={selectedCollegeTypeName}
        />
      ) : (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 2,
            border: "2px dashed",
            borderColor: "#dfe3e8",
            backgroundColor: "#f9fafb",
          }}
        >
          <Typography variant="body1" color="text.secondary">
            {!selectedInstitution
              ? "Please select an Institution Category to begin"
              : "Please select a College Type to view the score management form"}
          </Typography>
        </Paper>
      )}
    </Container>
  );
};

export default ScoreManagement;
