import { TextField } from "@mui/material";
import { useFormikContext } from "formik";
import React from "react";

function InputTextField({ name, value, label }) {
  const { setFieldValue } = useFormikContext();
  return (
    <TextField
      name={name}
      value={value}
      label={label}
      variant="outlined"
      fullWidth
      margin="normal"
      slotProps={{
        input: {
          readOnly: false,
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "10px",
        },
      }}
      onChange={(e) => setFieldValue(name, e.target.value)}
    />
  );
}

export default InputTextField;
