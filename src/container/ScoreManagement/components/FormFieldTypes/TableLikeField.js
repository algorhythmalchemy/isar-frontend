import React from "react";
import { Box, Typography, TextField, Divider } from "@mui/material";
import { handleWheel, distributeScoreEqually } from "../../utils/formHelpers";

/**
 * TableLikeField Component
 * Displays a table-like structure with options and number inputs
 * Supports Essential/Auxiliary categorization
 */
const TableLikeField = ({
  questionId,
  config,
  value,
  onChange,
  errors,
  onDistributeScore,
}) => {
  const { label, description, options, categories, hasTotalScore, columnLabel } = config;

  // Get all options from categories or direct options
  const allOptions = categories
    ? categories.flatMap((cat) => cat.options)
    : options || [];

  const handleTotalScoreChange = (e) => {
    const totalValue = e.target.value;
    onChange(questionId, "totalMarks", totalValue);
    
    if (hasTotalScore && onDistributeScore && allOptions.length > 0) {
      const setters = allOptions.map((option) => (val) =>
        onChange(questionId, option.key, val)
      );
      distributeScoreEqually(totalValue, allOptions.length, setters);
    }
  };

  const renderOptions = (optionsList, categoryLabel = null) => {
    return (
      <Box>
        {categoryLabel && (
          <Box
            sx={{
              bgcolor: "grey.50",
              p: 1.5,
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{ fontStyle: "italic", fontWeight: 600 }}
            >
              {categoryLabel}
            </Typography>
          </Box>
        )}
        {optionsList.map((option, index) => (
          <Box
            key={option.key}
            sx={{
              display: "grid",
              gridTemplateColumns: "60px 1fr 200px",
              borderBottom:
                index < optionsList.length - 1 ? "1px solid" : "none",
              borderColor: "divider",
              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            <Box
              sx={{
                p: 1.5,
                borderRight: "1px solid",
                borderColor: "divider",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography variant="body2">{option.key}.</Typography>
            </Box>
            <Box
              sx={{
                p: 1.5,
                borderRight: "1px solid",
                borderColor: "divider",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography variant="body2">{option.label}</Typography>
            </Box>
            <Box sx={{ p: 1 }}>
              <TextField
                type="number"
                value={value[option.key] || ""}
                onChange={(e) => onChange(questionId, option.key, e.target.value)}
                onWheel={handleWheel}
                size="small"
                variant="outlined"
                fullWidth
                inputProps={{ min: 0 }}
              />
            </Box>
          </Box>
        ))}
      </Box>
    );
  };

  return (
    <>
      {label && (
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
          {label}
        </Typography>
      )}
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {description}
        </Typography>
      )}

      <Box
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 1,
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "60px 1fr 200px",
            bgcolor: "grey.100",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              p: 1.5,
              fontWeight: 600,
              borderRight: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography variant="subtitle2" fontWeight={600}>
              Sl. No.
            </Typography>
          </Box>
          <Box
            sx={{
              p: 1.5,
              fontWeight: 600,
              borderRight: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography variant="subtitle2" fontWeight={600}>
              {columnLabel || "Facilities"}
            </Typography>
          </Box>
          <Box sx={{ p: 1.5, fontWeight: 600 }}>
            <Typography variant="subtitle2" fontWeight={600}>
              Number
            </Typography>
          </Box>
        </Box>

        {/* Options */}
        {categories
          ? categories.map((category) =>
              renderOptions(category.options, category.label)
            )
          : renderOptions(options)}

        {/* Total Score Input */}
        {hasTotalScore && (
          <>
            <Divider />
            <Box
              sx={{
                mt: 3,
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 2,
                bgcolor: "grey.50",
                borderRadius: 1,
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

export default TableLikeField;
