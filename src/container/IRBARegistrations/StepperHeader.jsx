import * as React from 'react';
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Typography,
  useTheme,
  StepConnector,
  stepConnectorClasses,
  StepIcon,
} from '@mui/material';
import Check from '@mui/icons-material/Check';
import { styled } from '@mui/material/styles';

const steps = ['Step 1', 'Step 2', 'Step 3'];
const activeStep = 1; // or use state

// Custom Connector styled with success color
const CustomConnector = styled(StepConnector)(({ theme }) => ({
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: theme.palette.success.main,
  },
}));

const CustomStepLabel = styled(StepLabel)(({ theme }) => ({
  flexDirection: 'column-reverse',
  '& .MuiStepLabel-label': {
    marginTop: theme.spacing(1),
  },
}));

// Custom StepIcon with success color handling
const CustomStepIconRoot = styled(StepIcon, {
  shouldForwardProp: (prop) => prop !== 'active' && prop !== 'completed' && prop !== 'error',
})(({ theme, ownerState }) => ({
  color: ownerState.completed || ownerState.active ? theme.palette.success.main : '#ccc',
  '& .MuiStepIcon-text': {
    fill: '#fff',
  },
}));

export default function StepperHeader() {
  const theme = useTheme();
  const percentage = Math.round(((activeStep + 1) / steps.length) * 100);

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep} alternativeLabel connector={<CustomConnector />}>
        {steps.map((label, index) => (
          <Step key={label}>
            <CustomStepLabel>
              <Typography variant="subtitle2">{label}</Typography>
              {index === activeStep && (
                <Typography variant="body2" sx={{ color: theme.palette.success.main }}>
                  {percentage}%
                </Typography>
              )}
            </CustomStepLabel>

            {/* <StepLabel
              StepIcon={(iconProps) => (
                <CustomStepIconRoot
                  {...iconProps}
                  icon={iconProps.icon}
                  ownerState={{
                    active: iconProps.active,
                    completed: iconProps.completed,
                    error: iconProps.error,
                  }}
                />
              )}
            >
              <Box sx={{ mb: 1 }}>
                <Typography variant="subtitle2">{label}</Typography>
              </Box>
              {index === activeStep && (
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.success.main,
                    fontWeight: 600,
                  }}
                >
                  Processing {percentage}%
                </Typography>
              )}
            </StepLabel> */}
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
