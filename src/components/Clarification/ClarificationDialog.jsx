import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
} from "@mui/material";

const ClarificationDialog = ({
  open,
  fieldLabel,
  value,
  onChange,
  onClose,
  onSubmit,
}) => (
  <Dialog open={open} onClose={onClose}>
    <DialogTitle>Add Clarification</DialogTitle>
    <DialogContent>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        You’re entering clarification for: <strong>{fieldLabel}</strong>
      </Typography>
      <TextField
        fullWidth
        multiline
        autoFocus
        label="Clarification Message"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Cancel</Button>
      <Button variant="contained" onClick={onSubmit}>
        Save
      </Button>
    </DialogActions>
  </Dialog>
);

export default ClarificationDialog;
