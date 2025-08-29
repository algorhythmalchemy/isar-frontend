import { TextField, Typography } from "@mui/material";
import { getIn, useFormikContext } from "formik";
import React from "react";

function YearField({
  name,
  value,
  label,
  placeholder,
  disabled = false,
  InputMode = "numeric",
  Pattern = "[0-9]*",
}) {
  const { setFieldValue, errors, touched } = useFormikContext();

  return (
    <>
      <TextField
        disabled={disabled}
        error={Boolean(getIn(touched, name) && getIn(errors, name))}
        helperText={getIn(touched, name) && getIn(errors, name)}
        type="text"
        variant="outlined"
        value={value}
        label={label}
        InputLabelProps={{
          shrink: true,
        }}
        inputProps={{
          inputMode: InputMode,
          pattern: Pattern,
          maxLength: 5,
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
          },
        }}
        onChange={(e) => setFieldValue(name, e.target.value)}
      />
    </>
  );
}

export default YearField;
