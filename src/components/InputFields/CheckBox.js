import React from "react";
import { useFormikContext } from "formik";
import {
  FormGroup,
  FormControlLabel,
  Checkbox,
  FormLabel,
} from "@mui/material";

function MultiSelectCheckboxField({ name, options = [] }) {
  const { values, setFieldValue } = useFormikContext();
  const selected = values[name] || [];

  const handleToggle = (option) => {
    const isSelected = selected.includes(option);
    const updated = isSelected
      ? selected.filter((o) => o !== option)
      : [...selected, option];
    setFieldValue(name, updated);
  };

  return (
    <>
      {/* optional: label above the group */}
      <FormLabel component="legend">Select all that apply:</FormLabel>
      {/* no 'row' prop → vertical stacking */}
      <FormGroup sx={{
        color:"#7A7A7A"
      }}>
        {options.map((option) => (
          <FormControlLabel
            key={option}
            control={
              <Checkbox
                name={name}
                value={option}
                checked={selected.includes(option)}
                onChange={() => handleToggle(option)}
              />
            }
            label={option}
          />
        ))}
      </FormGroup>
    </>
  );
}

export default MultiSelectCheckboxField;
