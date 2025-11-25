import { TextField } from "@mui/material";
import { getIn, useFormikContext } from "formik";

function InputTextField({ name, value, label, disabled = false }) {
  const { setFieldValue, errors, touched } = useFormikContext();
  return (
    <TextField
      disabled={disabled}
      error={Boolean(getIn(touched, name) && getIn(errors, name))}
      helperText={getIn(touched, name) && getIn(errors, name)}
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
      onChange={(e) => {
        if (e.target.value >= 0) {
          setFieldValue(name, e.target.value);
        }
      }}
    />
  );
}

export default InputTextField;
