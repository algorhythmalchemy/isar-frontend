import { TextField } from "@mui/material";
import { getIn, useFormikContext } from "formik";
import React from "react";

function InputTextField({ name, value, label, disabled = false }) {
  const { setFieldValue, errors, touched } = useFormikContext();
  return (
    <TextField
      disabled={disabled}
      error={Boolean(getIn(touched, name) && getIn(errors, name))}
      helperText={getIn(touched, name) && getIn(errors, name)}
      type="text"
      name={name}
      value={value}
      label={label}
      variant="outlined"
      fullWidth
      margin="normal"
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
      onChange={(e) => {
        const val = e.target.value;
        if (/^\d*$/.test(val)) { // only digits
          setFieldValue(name, val);
        }
      }}

    />
  );
}

export default InputTextField;
