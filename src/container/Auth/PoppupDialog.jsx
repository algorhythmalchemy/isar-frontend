import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';

const PopupDialog = ({ open, onClose, title = 'Notice', message = '', okText = 'OK' }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>{message}</DialogContent>
      <DialogActions>
        <Button onClick={onClose} autoFocus>
          {okText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PopupDialog;
