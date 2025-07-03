import React from "react";
import {
  Box,
  Grid,
  IconButton,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import AddCommentIcon from "@mui/icons-material/AddComment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditNoteIcon from "@mui/icons-material/EditNote";

/**
 * Wraps any field and adds a clarification icon (+ or ✅) with tooltip.
 */
const ClarifiableField = ({
  children,
  fieldName,
  fieldLabel,
  values,
  openClarificationDialog,
  viewOnly = false,
}) => {
  const clarification = values?.clarificationData?.[fieldName];
  const hasClarification =
    clarification?.isClarificationRequired &&
    clarification?.clarificationMessage;
  const theme = useTheme();
  return (
    <Box>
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
          {hasClarification ? (
            <Box display="flex" alignItems="center">
              <CheckCircleIcon color="success" fontSize="medium" />
            </Box>
          ) : (
            <IconButton
              color="primary"
              size="medium"
              onClick={() => openClarificationDialog(fieldName, fieldLabel)}
              sx={{ p: 0.5 }}
            >
              <AddCommentIcon fontSize="medium" />
            </IconButton>
          )}
        </Tooltip>
      </Box>

      {clarification?.clarificationMessage && (
        <Typography variant="body2" color={theme?.palette.info.main} my={1}>
          {clarification?.clarificationMessage}{" "}
          <IconButton
            color="info"
            size="medium"
            onClick={() => openClarificationDialog(fieldName, fieldLabel)}
            sx={{ p: 0.5 }}
          >
            <EditNoteIcon fontSize="inherit" />
          </IconButton>
        </Typography>
      )}
    </Box>
  );
};

export default ClarifiableField;
