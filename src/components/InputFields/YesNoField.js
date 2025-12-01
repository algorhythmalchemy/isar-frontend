import React from "react";

import { useFormikContext } from "formik";

import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";

function YesNoField({ name, value, disabled = false }) {
  const { setFieldValue } = useFormikContext();
  return (
    <RadioGroup
      disabled={disabled}
      row
      name={name}
      value={value || ""}
      onChange={(e) => setFieldValue(name, e.target.value)}
      sx={{
        color: "#7A7A7A",
      }}
    >
      <FormControlLabel
        disabled={disabled}
        value={true}
        control={<Radio />}
        label={"Yes"}
      />
      <FormControlLabel
        disabled={disabled}
        value={false}
        control={<Radio />}
        label={"No"}
      />
    </RadioGroup>
  );
}

export default YesNoField;
