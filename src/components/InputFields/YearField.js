import { TextField, Typography } from "@mui/material";
import { getIn, useFormikContext } from "formik";
import React from "react";

function YearField({ name, value, label, placeholder, disabled = false }) {
  const { setFieldValue, errors, touched } = useFormikContext();

  return (
    <>
      <TextField
        disabled={disabled}
        error={Boolean(getIn(touched, name) && getIn(errors, name))}
        helperText={getIn(touched, name) && getIn(errors, name)}
        type="number"
        variant="outlined"
        value={value}
        label={label}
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
