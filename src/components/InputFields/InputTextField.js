import { TextField } from "@mui/material";
import { useFormikContext } from "formik";
import React from "react";

function InputTextField({ name, value, label }) {
  const { setFieldValue } = useFormikContext();
  return (
    <TextField
      type="number"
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
      onChange={(e) => setFieldValue(name, Number(e.target.value))}
    />
  );
}

export default InputTextField;
