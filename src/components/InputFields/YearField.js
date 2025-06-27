import { TextField, Typography } from "@mui/material";
import React from "react";

function YearField({ name, value, label, placeholder }) {
  return (
    <>
      <Typography>{label}</Typography>
      <TextField
        type="number"
        variant="outlined"
        value={value}
        InputLabelProps={{
          shrink: true, // keeps the label always above the input
        }}
        inputProps={{
          inputMode: "numeric",
          pattern: "[0-9]*",
          maxLength: 5,
        }}
      />
    </>
  );
}

export default YearField;
