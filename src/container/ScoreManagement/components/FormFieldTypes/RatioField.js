import React from "react";
import { Grid, TextField, Typography } from "@mui/material";
import { handleWheel } from "../../utils/formHelpers";

/**
 * RatioField Component
 * Displays two fields side by side (e.g., Total Score and Ratio/Count)
 */
const RatioField = ({
  questionId,
  config,
  value,
  onChange,
  errors,
}) => {
  const { fields, label, description } = config;

  return (
    <>
      {label && (
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          {label}
        </Typography>
      )}
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
      )}
      <Grid container spacing={2}>
        {fields.map((field) => (
          <Grid key={field.name} size={{ xs: 12, md: 6 }}>
            <TextField
              type="number"
              onWheel={handleWheel}
              label={field.label}
              value={value[field.name] || ""}
              onChange={(e) => onChange(questionId, field.name, e.target.value)}
              fullWidth
              variant="outlined"
              error={Boolean(errors?.[`${questionId}_${field.name}`])}
              helperText={errors?.[`${questionId}_${field.name}`]}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default RatioField;
