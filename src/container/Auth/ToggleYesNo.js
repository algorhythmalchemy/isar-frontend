import React from 'react';
import { Grid, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { useFormik } from 'formik';
import { borderBottom, Box, styled } from '@mui/system';

// Custom styled ToggleButtonGroup
const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  //   border: `1px solid ${theme.palette.primary.main}`, // Blue border
  borderRadius: '4px',
  display: 'flex',
  overflow: 'hidden',
  '& .MuiToggleButtonGroup-grouped': {
    margin: 0,
    border: 'none', // Remove default borders between buttons
    position: 'relative',
    '&:not(:last-child)::after': {
      content: '""',
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: '1px',
      background: `linear-gradient(
        to bottom right,
        transparent 49%,
        ${theme.palette.primary.main} 50%,
        transparent 51%
      )`, // Diagonal separator effect
    },
    '&:first-of-type': {
      borderTopLeftRadius: '6px',
      borderBottomLeftRadius: '6px',
      clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 100%, 0 100%)',
      paddingRight: '20px',
    },
    '&:last-of-type': {
      borderTopRightRadius: '6px',
      borderBottomRightRadius: '6px',
      clipPath: 'polygon(12px 0, 100% 0, 100% 100%, 0 100%)',
      paddingLeft: '20px',
      marginLeft: '-12px',
    },
  },
}));

// Custom styled ToggleButton
const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
  padding: '8px 16px',
  fontWeight: 500,
  color: theme.palette.text.primary,
  borderRadius: '10px',
  border: `1px solid ${theme.palette.primary.main}`,
  '&.Mui-selected': {
    backgroundColor: theme.palette.primary.main, // Blue background when selected
    color: theme.palette.common.white, // White text when selected
    '&:hover': {
      backgroundColor: theme.palette.primary.dark, // Slightly darker blue on hover
    },
  },
  '&:hover': {
    backgroundColor: theme.palette.action.hover, // Light hover effect when not selected
  },
}));

const AccreditationForm = ({ value, handleAccreditedChange }) => {
  return (
    <>
      <Typography variant="subtitle1" fontWeight={500}>
        Are you previously accredited
      </Typography>
      <Box>
        <StyledToggleButtonGroup
          value={value}
          exclusive
          onChange={handleAccreditedChange}
          aria-label="accreditation status"
        >
          <StyledToggleButton value="true">YES</StyledToggleButton>
          <StyledToggleButton value="false">NO</StyledToggleButton>
        </StyledToggleButtonGroup>
      </Box>
    </>
  );
};

export default AccreditationForm;
