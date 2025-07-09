import { TextField, Typography } from "@mui/material";
import { useFormikContext } from "formik";
import React from "react";

function YearField({ name, value, label, placeholder }) {
  const { setFieldValue } = useFormikContext();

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
        slotProps={{
          input: {
            readOnly: false,
            inputMode: "numeric",
            pattern: "[0-9]*",
            maxLength: 5,
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
          },
        }}
        onChange={(e) => setFieldValue(name, Number(e.target.value))}
      />
    </>
  );
}

export default YearField;
