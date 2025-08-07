import React, { useState } from "react";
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
}) => {
  const [error, setError] = useState("");

  // const handleChange = (e) => {
  //   const newValue = e.target.value;
  //   onChange(newValue);
  //   if (newValue.length >= 5 && newValue.length <= 500) {
  //     setError("");
  //   }
  // };

  // const handleSubmit = () => {
  //   if (value.length < 5 || value.length > 500) {
  //     setError("Clarification message must be between 5 and 500 characters");
  //     return;
  //   }
  //   setError("");
  //   onSubmit();
  // };

  const handleChange = (e) => {
    const newValue = e.target.value;
    onChange(newValue);

    const trimmedValue = newValue.trim();
    if (
      trimmedValue.length > 0 &&
      (trimmedValue.length < 5 || trimmedValue.length > 500)
    ) {
      setError("Clarification message must be between 5 and 500 characters.");
    } else {
      setError("");
    }
  };
  const handleSubmit = () => {
    const trimmedValue = value.trim();
    if (
      trimmedValue.length > 0 &&
      (trimmedValue.length < 5 || trimmedValue.length > 500)
    ) {
      setError("Clarification message must be between 5 and 500 characters");
      return;
    }
    setError("");
    onSubmit();
  };
  // const handleClear = async () => {
  //   await onChange("");
  //   onSubmit();
  // };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add Clarification</DialogTitle>
      <DialogContent>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          You’re entering clarification for: <strong>{fieldLabel}</strong>
        </Typography>
        <TextField
          autoComplete="off"
          fullWidth
          multiline
          autoFocus
          label="Clarification Message"
          value={value}
          onChange={handleChange}
          error={!!error}
          helperText={error}
        />
      </DialogContent>
      <DialogActions>
        {/* <Button onClick={handleClear} color="warning">
          Clear
        </Button> */}

        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ClarificationDialog;
