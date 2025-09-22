import React from "react";
import { useFormikContext } from "formik";
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";

function RadioSelectField({ name, options, value }) {
  const { setFieldValue } = useFormikContext();

  const handleChange = (event) => {
    const selectedValue = event.target.value;
    const selectedIndex = options.indexOf(selectedValue);
    setFieldValue(name, [{ optionId: selectedIndex }]);
  };

  // Find the selected option string from the value prop
  const selectedOption =
    value && value.length > 0 ? options[value[0].optionId] : "";

  // console.log("selectedOption-===", selectedOption);

  return (
    <FormControl component="fieldset">
      <RadioGroup name={name} value={selectedOption} onChange={handleChange}>
        {options.map((option, idx) => (
          <FormControlLabel
            key={idx}
            value={option}
            control={<Radio />}
            label={option}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
}

export default RadioSelectField;
