import React, { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Tooltip,
  Divider,
} from "@mui/material";
import { STATUS_CLARIFICATIONS } from "@/components/Clarification/clarificationConstants";
import { useTranslation } from "react-i18next";

const ClarificationActions = ({
  clarificationId,
  status,
  handleSubmitClarification,
  hasUnsavedChanges,
  isAllowtoSubmitCla,
}) => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();
  const [actionType, setActionType] = useState(null); // 'REQUIRED' | 'CLOSED'

  const handleOpenDialog = (type) => {
    setActionType(type);
    setOpen(true);
  };

  const handleConfirm = () => {
    if (actionType) {
      handleSubmitClarification(STATUS_CLARIFICATIONS[actionType]);
    }
    setOpen(false);
    setActionType(null);
  };

  const handleCancel = () => {
    setOpen(false);
    setActionType(null);
  };

  return (
    <>
      {clarificationId && (
        <Box display={"flex"} justifyContent={"center"} my={2} gap={2}>
          {status === STATUS_CLARIFICATIONS?.REVIEW && (
            <Button
              variant="contained"
              color="warning"
              size="large"
              sx={{ textTransform: "none" }}
              onClick={() => handleOpenDialog("CLOSED")}
            >
              Close Clarification
            </Button>
          )}
          {status === STATUS_CLARIFICATIONS?.CREATE &&
            isAllowtoSubmitCla?.isAllowed && (
              <Tooltip
                title={
                  hasUnsavedChanges
                    ? "You have unsaved changes in one of the sections. Please save them before submitting."
                    : ""
                }
              >
                <span>
                  <Button
                    variant="contained"
                    color="success"
                    size="large"
                    sx={{ textTransform: "none" }}
                    onClick={() => handleOpenDialog("REQUIRED")}
                    disabled={hasUnsavedChanges}
                  >
                    {t("Submit_Clarification")}
                  </Button>
                </span>
              </Tooltip>
            )}
        </Box>
      )}

      <Dialog open={open} onClose={handleCancel}>
        <DialogTitle>Confirm Action</DialogTitle>
        <DialogContent>
          <Typography variant="h6" gutterBottom>
            Are you sure you want to proceed with
            <strong>
              {actionType === "CLOSED"
                ? "close this clarification"
                : "submitting this clarification to the HEI?"}
              ?
            </strong>
          </Typography>
          <Typography color="info">
            {" "}
            <Divider />
            <span>
              <i>Total Clarifications Requested are {" : "}</i>
              <b>
                {" "}
                <u>
                  {" "}
                  {Number(
                    isAllowtoSubmitCla?.count?.basicEligibility +
                      isAllowtoSubmitCla?.count?.generalInformation +
                      isAllowtoSubmitCla?.count?.academicInformation +
                      isAllowtoSubmitCla?.count?.declarationAndPayment
                  )}
                </u>
              </b>
            </span>
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel}>Cancel</Button>
          <Button
            onClick={handleConfirm}
            variant="contained"
            color={actionType === "CLOSED" ? "warning" : "success"}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ClarificationActions;
