import React from "react";
import { Box, Typography, TextField, Divider } from "@mui/material";
import { handleWheel, distributeScoreEqually } from "../../utils/formHelpers";

const OptionGroupField = ({
  questionId,
  config,
  value,
  onChange,
  errors,
  onDistributeScore,
}) => {
  const { label, description, options, hasTotalScore } = config;

  const handleTotalScoreChange = (e) => {
    const totalValue = e.target.value;
    onChange(questionId, "totalMarks", totalValue);

    if (hasTotalScore && onDistributeScore && options) {
      const setters = options.map(
        (option) => (val) => onChange(questionId, option.key, val)
      );
      distributeScoreEqually(totalValue, options.length, setters);
    }
  };

  return (
    <>
      {label && (
        <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>
          {label}
        </Typography>
      )}
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
      )}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {options.map((option) => (
          <Box
            key={option.key}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {option.key}. {option.label}
            </Typography>
            <TextField
              type="number"
              placeholder="Enter marks"
              value={value[option.key] || ""}
              onChange={(e) => onChange(questionId, option.key, e.target.value)}
              onWheel={handleWheel}
              sx={{ width: 150 }}
              variant="outlined"
              size="small"
              inputProps={{ min: 0 }}
            />
          </Box>
        ))}
        {hasTotalScore && (
          <>
            <Divider />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                pt: 1,
              }}
            >
              <Typography variant="body2" fontWeight={600}>
                Total Score
              </Typography>
              <TextField
                type="number"
                value={value.totalMarks || ""}
                onChange={handleTotalScoreChange}
                onWheel={handleWheel}
                sx={{ width: 150 }}
                variant="outlined"
                size="small"
                inputProps={{ min: 0 }}
              />
            </Box>
          </>
        )}
      </Box>
    </>
  );
};

export default OptionGroupField;
