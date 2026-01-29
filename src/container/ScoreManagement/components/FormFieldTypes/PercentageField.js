import React from "react";
import { TextField, Typography } from "@mui/material";
import { handleWheel } from "../../utils/formHelpers";

/**
 * PercentageField Component
 * Displays a single percentage input field
 */
const PercentageField = ({
  questionId,
  config,
  value,
  onChange,
  errors,
}) => {
  const { label, description } = config;

  return (
    <>
      {label && (
        <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>
          {label}
        </Typography>
      )}
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {description}
        </Typography>
      )}
      <TextField
        type="number"
        label="Enter percentage"
        value={value.value || ""}
        onChange={(e) => onChange(questionId, "value", e.target.value)}
        onWheel={handleWheel}
        InputProps={{
          endAdornment: <Typography sx={{ ml: 0.5 }}>%</Typography>,
        }}
        sx={{ width: 220 }}
        variant="outlined"
        size="small"
        inputProps={{ min: 0, max: 100 }}
        error={Boolean(errors?.[`${questionId}_value`])}
        helperText={errors?.[`${questionId}_value`]}
      />
    </>
  );
};

export default PercentageField;
