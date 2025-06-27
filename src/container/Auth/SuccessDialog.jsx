import React from 'react';
import { Dialog, DialogContent, Typography, Button, Box, Stack, useTheme } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function SuccessDialog({ open, onContinue, onExit, registrationId }) {
  const theme = useTheme();

  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="md"
      slotProps={{
        paper: {
          sx: {
            m: 0,
            position: 'absolute',
            top: '33%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          },
        },
      }}
    >
      <DialogContent>
        <Box textAlign="center" p={2}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CheckCircleIcon sx={{ color: 'green', fontSize: 50 }} />
            <Typography variant="h4" sx={{ mt: 2, color: 'green', fontWeight: 600 }}>
              Registration Successful!
            </Typography>
          </Box>
          <Typography variant="body1" fontWeight="medium">
            {/* Your account details have been successfully submitted. */}
            {registrationId?.message}
          </Typography>

          <Typography variant="body1" sx={{ mt: 1 }}>
            Your institutional account details have been submitted successfully. Your Registration
            ID:{' '}
            <Typography
              variant="h3"
              component="span"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 500,
              }}
            >
              {registrationId.id}
            </Typography>{' '}
            has been sent to your registered email address.
          </Typography>
          <Typography variant="body1">
            {' '}
            Click 'Continue' to complete the IRBA or click “Exit” to come back later & proceed with
            IRBA.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" mt={4}>
            <Button variant="contained" onClick={onContinue} sx={{ px: 4 }}>
              Continue
            </Button>
            <Button variant="outlined" onClick={onExit} sx={{ px: 4 }}>
              Exit
            </Button>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
