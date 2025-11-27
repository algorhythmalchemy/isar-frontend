import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  IconButton,
  Button,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CommitteeDetailsAccordion from "./CommitteeDetailsAccordion";

export default function CommitteeDialog({
  openDialog,
  handleClose,
  selectedUser,
  handleAction,
}) {
  const [actionType, setActionType] = useState(null);
  const [remark, setRemark] = useState("");
  const [remarkError, setRemarkError] = useState("");

  const handleConfirm = () => {
    if (actionType === "rejected" && !remark.trim()) {
      setRemarkError("Remark is required for rejection");
      return;
    }
    handleAction(actionType, remark);
    resetDialog();
  };

  const resetDialog = () => {
    setActionType(null);
    setRemark("");
    setRemarkError("");
    handleClose();
  };

  return (
    <Dialog open={openDialog} maxWidth="md">
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">
          {`\t\t Current Status: ${selectedUser?.status}`}{" "}
          {`(${selectedUser?.name}) - `}
          {actionType
            ? actionType === "accepted"
              ? "Confirm Acceptance"
              : "Confirm Rejection"
            : "Committee Details"}
        </Typography>
        <IconButton onClick={resetDialog} color="error">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {!actionType && selectedUser && (
          <CommitteeDetailsAccordion uid={selectedUser?.userId} />
        )}

        {actionType && actionType === "accepted" && (
          <Typography>
            Are you sure you want to accept this Committee?
          </Typography>
        )}

        {actionType && actionType === "rejected" && (
          <TextField
            autoFocus
            margin="dense"
            label="Rejection Remark"
            type="text"
            fullWidth
            value={remark}
            onChange={(e) => {
              setRemark(e.target.value);
              if (remarkError) setRemarkError("");
            }}
            error={Boolean(remarkError)}
            helperText={remarkError}
          />
        )}
      </DialogContent>

      <DialogActions>
        {!actionType && selectedUser?.status !== "ACCEPT" && (
          <>
            <Button
              color="success"
              variant="contained"
              size="small"
              onClick={() => setActionType("accepted")}
            >
              Accept
            </Button>
            <Button
              color="error"
              variant="contained"
              size="small"
              onClick={() => setActionType("rejected")}
            >
              Reject
            </Button>
          </>
        )}

        {actionType && (
          <>
            <Button onClick={() => setActionType(null)}>Cancel</Button>
            <Button
              onClick={handleConfirm}
              color={actionType === "accepted" ? "success" : "error"}
              variant="contained"
            >
              {actionType === "accepted" ? "Yes, Accept" : "Reject"}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
