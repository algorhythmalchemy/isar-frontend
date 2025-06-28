import React from "react";
import { Box, IconButton, Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

/**
 * Wraps any field and adds a clarification icon (+ or ✅) with tooltip.
 */
const ClarifiableField = ({
  children,
  fieldName,
  fieldLabel,
  values,
  openClarificationDialog,
}) => {
  const clarification = values?.clarificationData?.[fieldName];
  const hasClarification =
    clarification?.isClarificationRequired &&
    clarification?.clarificationMessage;

  return (
    <Box display="flex" alignItems="center" gap={1}>
      {children}
      <Tooltip
        title={
          hasClarification
            ? `Clarification: ${clarification.clarificationMessage}`
            : "Add clarification"
        }
        arrow
        placement="top"
      >
        <IconButton
          size="small"
          onClick={() => openClarificationDialog(fieldName, fieldLabel)}
          sx={{ p: 0.5 }}
        >
          {hasClarification ? (
            <CheckCircleIcon color="success" fontSize="small" />
          ) : (
            <AddIcon fontSize="small" />
          )}
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default ClarifiableField;
