import React from "react";
import {
  Box,
  Divider,
  IconButton,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import AddCommentIcon from "@mui/icons-material/AddComment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditNoteIcon from "@mui/icons-material/EditNote";
import HistoryIcon from "@mui/icons-material/History";
import VersionDialogTable from "./VersionDialogTable";
import { STATUS_CLARIFICATIONS } from "./clarificationConstants";
import { useSelector } from "react-redux";

/**
 * Wraps any field and adds a clarification icon (+ or ✅) with tooltip.
 */
const ClarifiableField = ({
  children,
  fieldName,
  fieldLabel,
  values,
  openClarificationDialog,
  dataQuery,
  clarificationQuery,
  disabled,
  // New prop to handle the lock logic passed from the parent component
  isClarificationDisabled = false,
}) => {
  const clarification = values?.clarificationData?.[fieldName];

  const hasClarification =
    clarification?.isClarificationRequired &&
    clarification?.clarificationMessage;
  const theme = useTheme();
  const [versionDialogOpen, setVersionDialogOpen] = React.useState(false);
  const {
    status,
    viewOnly,
    number: clarificationVersion,
  } = useSelector((state) => state.irbaClarification.clarificationData);

  // Combine standard disabled state with the specific lock
  const isActionDisabled = disabled || isClarificationDisabled;

  // Determine Tooltip text
  const getTooltipTitle = () => {
    if (isClarificationDisabled) {
      return "Clarification disabled: Clarification already exists at the related Parent/Child level.";
    }
    if (disabled) {
      return "Clarification currently not editable";
    }
    if (hasClarification) {
      return `Clarification: ${clarification.clarificationMessage}`;
    }
    return "Add clarification";
  };

  return (
    <Box>
      {viewOnly === false ? (
        <Box display="flex" alignItems="center" gap={1}>
          {children}

          <Tooltip title={getTooltipTitle()} arrow placement="top">
            {hasClarification ? (
              <Box display="flex" alignItems="center">
                <CheckCircleIcon color="success" fontSize="medium" />
              </Box>
            ) : (
              <Box>
                {/* Box wrapper needed for Tooltip to work on disabled buttons */}
                <IconButton
                  color="primary"
                  size="medium"
                  onClick={() => openClarificationDialog(fieldName, fieldLabel)}
                  sx={{ p: 0.5 }}
                  disabled={isActionDisabled}
                >
                  <AddCommentIcon fontSize="medium" />
                </IconButton>
              </Box>
            )}
          </Tooltip>
        </Box>
      ) : (
        <Box display="flex" alignItems="center" gap={1}>
          {children}
          {hasClarification && (
            <Box display="flex" alignItems="center">
              <CheckCircleIcon color="success" fontSize="medium" />
            </Box>
          )}
          {(clarificationVersion <= 1
            ? status === STATUS_CLARIFICATIONS?.REVIEW ||
              status === STATUS_CLARIFICATIONS?.CLOSED
            : true) && (
            <>
              <Divider
                orientation="vertical"
                sx={{
                  height: 20,
                  alignSelf: "center",
                  mx: 0.1,
                }}
                flexItem
              />

              <Tooltip title="View Version History" arrow>
                <span>
                  <IconButton
                    color="secondary"
                    size="medium"
                    onClick={() => setVersionDialogOpen(true)}
                    sx={{ p: 0.5 }}
                    disabled={disabled && !hasClarification}
                  >
                    <HistoryIcon fontSize="medium" />
                  </IconButton>
                </span>
              </Tooltip>
            </>
          )}
        </Box>
      )}

      {clarification?.clarificationMessage && (
        <Box
          display="flex"
          alignItems="center"
          flexWrap="wrap"
          my={1}
          gap={1}
          sx={{ wordBreak: "break-word" }}
        >
          <Typography
            variant="body2"
            color={theme?.palette.success.light}
            sx={{ wordBreak: "break-word", whiteSpace: "pre-line", flex: 1 }}
          >
            <strong>clarification : </strong>
            {clarification?.clarificationMessage}
          </Typography>
          {viewOnly === false && (
            <IconButton
              color="warning"
              size="medium"
              onClick={() => openClarificationDialog(fieldName, fieldLabel)}
              sx={{ p: 0.5 }}
              disabled={isActionDisabled}
            >
              <EditNoteIcon fontSize="inherit" />
            </IconButton>
          )}
        </Box>
      )}
      {clarification?.clarificationResponse && (
        <Box
          display="flex"
          alignItems="center"
          flexWrap="wrap"
          my={1}
          gap={1}
          sx={{ wordBreak: "break-word" }}
        >
          <Typography
            variant="body2"
            color={theme?.palette.error.light}
            sx={{ wordBreak: "break-word", whiteSpace: "pre-line", flex: 1 }}
          >
            <strong>HEI Reply: </strong>
            {clarification?.clarificationResponse}
          </Typography>
        </Box>
      )}
      {(clarificationVersion <= 1
        ? status === STATUS_CLARIFICATIONS?.REVIEW ||
          status === STATUS_CLARIFICATIONS?.CLOSED
        : true) && (
        <>
          {/* <IconButton
            color="secondary"
            size="medium"
            onClick={() => setVersionDialogOpen(true)}
            sx={{ p: 0.5 }}
            disabled={disabled && !hasClarification}
          >
            <Tooltip title="View Version History" arrow>
              <HistoryIcon fontSize="medium" />
            </Tooltip>
          </IconButton> */}
          {versionDialogOpen && (
            <VersionDialogTable
              open={versionDialogOpen}
              handleClose={() => setVersionDialogOpen(false)}
              title={
                <>
                  Version History for <strong>"{fieldLabel}"</strong>
                </>
              }
              dataQuery={dataQuery}
              clarificationQuery={clarificationQuery}
              clarificationMessage={clarification?.clarificationMessage}
              clarificationResponse={clarification?.clarificationResponse}
              children={children}
            />
          )}
        </>
      )}
    </Box>
  );
};

export default ClarifiableField;
