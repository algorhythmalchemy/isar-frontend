import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { useFormikContext } from "formik";
import React from "react";

function YesNoField({ name, value }) {
  const { setFieldValue } = useFormikContext();
  return (
    <>
      <RadioGroup
        row
        name={name}
        value={value || ""}
        onChange={(e) => setFieldValue(name, e.target.value)}
        sx={{
          color: "#7A7A7A",
        }}
      >
        <FormControlLabel value="yes" control={<Radio />} label="Yes" />
        <FormControlLabel value="no" control={<Radio />} label="No" />
      </RadioGroup>
    </>
  );
}

export default YesNoField;
