import React, { useState } from 'react';
import { Box, Typography, IconButton, Button, Checkbox, Grid, Paper } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export default function EligibilityCriteria({ isCollege = false, onClose, onContinue }) {
  const [checkedItems, setCheckedItems] = useState(
    isCollege ? [false, false, false] : [false, false],
  );

  const handleCheck = (index) => {
    const updated = [...checkedItems];
    updated[index] = !updated[index];
    setCheckedItems(updated);
  };

  // College vs University content
  const title = isCollege
    ? 'Eligibility Criteria for College'
    : 'Eligibility Criteria for University';
  const content = isCollege
    ? [
        `Higher Education Institution affiliated to a University or recognized by the respective Statutory Regulatory Authority (SRA) with valid AISHE code.`,
        `Stand-alone Institutions that are offering PG-diploma programmes should have the degree equivalence certificate from the Association of Indian Universities (AIU).`,
        `At least two batches of students should have graduated from any of the programmes offered at the time of application for Basic Accreditation.`,
      ]
    : [
        `A University recognized by the UGC with valid AISHE code (Other than INIs and CFTIs).`,
        `At least two batches of students should have graduated from any of the programmes offered by the university at the time of application for Basic Accreditation.`,
      ];

  return (
    <Box
      sx={{
        bgcolor: '#e5e8fb', // Background like in your image
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4,
      }}
    >
      <Box
        sx={{
          maxWidth: 1000,
          width: '100%',
          bgcolor: '#fff',
          borderRadius: 3,
          boxShadow: 3,
          p: 4,
          mt: -15,
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid size={12}>
            <Box display="flex" justifyContent="space-between">
              <Paper
                elevation={0}
                sx={{
                  px: 2,
                  py: 1,
                  bgcolor: '#dfe6fd',
                  color: '#1b2f75',
                  borderRadius: 2,
                  fontWeight: 600,
                }}
              >
                {title}
              </Paper>
              {onClose && (
                <IconButton onClick={onClose}>
                  <CloseIcon />
                </IconButton>
              )}
            </Box>
          </Grid>

          {/* Left - Criteria List */}
          <Grid size={{ xs: 12, xl: 7 }}>
            <Box mt={2}>
              {content.map((text, index) => (
                <Box key={index} display="flex" alignItems="flex-start" mb={2}>
                  <Checkbox
                    checked={checkedItems[index]}
                    onChange={() => handleCheck(index)}
                    sx={{ mt: '-4px' }}
                  />
                  <Typography color="#1b2f75">{text}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Right - Illustration */}
          <Grid size={{ xs: 12, xl: 5 }}>
            <Box
              component="img"
              src="images/eligibility.svg" // Replace with correct image path
              alt="Graduates"
              sx={{ width: '100%', maxWidth: 300, mx: 'auto' }}
            />
          </Grid>
        </Grid>

        {/* Continue Button */}
        <Box mt={4} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            onClick={onContinue}
            disabled={!checkedItems.every(Boolean)}
            sx={{
              bgcolor: '#162f6a',
              color: '#fff',
              borderRadius: '8px',
              textTransform: 'none',
              px: 4,
            }}
          >
            Continue
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
