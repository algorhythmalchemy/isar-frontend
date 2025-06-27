import React from 'react';
import { Box, Dialog, IconButton, Paper, Typography } from '@mui/material';
import OtpInputForm from '@/components/OTP/OtpInputForm';
import CloseIcon from '@mui/icons-material/Close';

const EmailOtpDialog = ({ open, onClose, onSubmit, isActive, onExpire, value, makeTime }) => {
  return (
    <Dialog
      open={open}
      onClose={(event, reason) => {
        if (reason !== 'backdropClick' && reason !== 'escapeKeyDown') {
          onClose(); // Only close if NOT from backdrop or escape
        }
      }}
    >
      <Paper elevation={3} sx={{ p: 2, maxWidth: 400, mx: 'auto' }}>
        <Box display={'flex'} justifyContent={'space-between'} mb={1}>
          <Typography variant="h6" align="center" gutterBottom>
            Enter Email OTP
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon color="error" />
          </IconButton>
        </Box>
        <OtpInputForm
          length={6}
          onSubmit={onSubmit}
          isActive={isActive}
          onExpire={onExpire}
          onClose={onClose}
          value={value}
          makeTime={makeTime}
        />
      </Paper>
    </Dialog>
  );
};

export default EmailOtpDialog;
