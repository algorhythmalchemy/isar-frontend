import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Box from "@mui/system/Box";
import React from "react";

function PreviewImageDialog({
  PreviewOpen,
  SetPreviewOpen,
  setSeeImage,
  previewImage,
}) {
  return (
    <Dialog
      open={PreviewOpen}
      onClose={() => SetPreviewOpen(false)}
      maxWidth="md"
    >
      <DialogTitle>Image Preview</DialogTitle>
      <DialogContent>
        <Box
          component="img"
          src={previewImage}
          alt="Preview"
          sx={{ width: "100%" }}
        />
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            SetPreviewOpen(false);
            setSeeImage("");
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default PreviewImageDialog;
