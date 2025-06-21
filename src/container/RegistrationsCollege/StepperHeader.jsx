import * as React from 'react';
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckIcon from '@mui/icons-material/Check';
import { stepConnectorClasses } from '@mui/material/StepConnector';

// ✅ 1. Custom Connector with success coloring for completed steps
const CustomConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 25, // ⬅️ Moves the line below the center of the circle
    padding: '0px 10px 0px 10px',
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 2,
    border: 0,
    borderRadius: 1,
    backgroundColor: theme.palette.grey[300],
  },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    backgroundColor: theme.palette.success.main,
  },
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    backgroundColor: theme.palette.success.main,
  },
}));

// ✅ 2. Custom Step Icon that uses success color only when completed
const StepIconWrapper = styled('div')(({ theme, ownerState }) => ({
  width: 48,
  height: 48,
  borderRadius: '50%',
  backgroundColor: ownerState.completed ? theme.palette.success.main : theme.palette.common.white,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: `2px solid ${
    ownerState.completed
      ? theme.palette.success.main
      : ownerState.active
        ? theme.palette.grey[400]
        : theme.palette.grey[300]
  }`,
  transition: 'all 0.3s ease-in-out',
}));

function CustomStepIcon(props) {
  const { active, completed, icon } = props;
  const theme = useTheme();

  return (
    <StepIconWrapper ownerState={{ active, completed }}>
      {completed ? (
        <CheckIcon sx={{ color: '#fff' }} fontSize="medium" />
      ) : (
        <Typography
          variant="subtitle1"
          sx={{
            color: theme.palette.grey[400], // Gray number for inactive
            fontWeight: 500,
          }}
        >
          {icon}
        </Typography>
      )}
    </StepIconWrapper>
  );
}

// ✅ 3. Label styles with primary for active, success for completed
const CustomStepLabel = styled(StepLabel)(({ theme }) => ({
  '& .MuiStepLabel-label': {
    fontSize: 13,
    fontWeight: 600,
    marginTop: theme.spacing(1),
    color: theme.palette.grey[500],
    '&.Mui-active': {
      color: theme.palette.text.primary,
    },
    '&.Mui-completed': {
      color: theme.palette.success.main,
    },
  },
  '& .MuiStepLabel-iconContainer': {
    padding: 0,
  },
}));

// ✅ 4. Main Stepper Component
export default function StepperHeader({ steps, activeStep }) {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box sx={{ width: '100%', py: 2 }}>
      <Stepper activeStep={activeStep} alternativeLabel connector={<CustomConnector />}>
        {steps.map((label, index) => (
          <Step key={label}>
            <CustomStepLabel StepIconComponent={CustomStepIcon}>
              <Typography
                variant="body1"
                sx={{
                  fontSize: isSmall ? 12 : 14,
                  fontWeight: 500,
                  textAlign: 'center',
                }}
              >
                {label}
              </Typography>
            </CustomStepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
