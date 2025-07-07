import React, { useState } from "react";
import {
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { STATUS_INSTITUTE } from "@/components/Clarification/clarificationConstants";

const RejectionDialogSchema = Yup.object().shape({
  rejectionMessage: Yup.string()
    .trim()
    .required("Rejection reason is required"),
});

const InstitutionActionButtons = ({ institution, handleAction }) => {
  const [dialogType, setDialogType] = useState(null); // 'accept' | 'reject'

  const formik = useFormik({
    initialValues: {
      rejectionMessage: "",
    },
    validationSchema: RejectionDialogSchema,
    onSubmit: (values, { resetForm }) => {
      handleAction(
        institution,
        STATUS_INSTITUTE?.REJECT,
        values.rejectionMessage
      );
      setDialogType(null);
      resetForm();
    },
  });

  const handleAccept = () => {
    handleAction(institution, STATUS_INSTITUTE?.ACCEPT);
    setDialogType(null);
  };

  return (
    <>
      {institution.status === STATUS_INSTITUTE?.REVIEW && (
        <>
          <Grid item>
            <Button
              variant="contained"
              size="small"
              color="success"
              onClick={() => setDialogType("accept")}
            >
              Accept
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant="contained"
              size="small"
              color="error"
              onClick={() => setDialogType("reject")}
            >
              Reject
            </Button>
          </Grid>
        </>
      )}

      {/* Reject Dialog (Formik) */}
      <Dialog open={dialogType === "reject"} fullWidth maxWidth="sm">
        <form onSubmit={formik.handleSubmit}>
          <DialogTitle>
            Provide Rejection Reason - {institution?.name}
          </DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Rejection Message"
              name="rejectionMessage"
              value={formik.values.rejectionMessage}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.rejectionMessage &&
                Boolean(formik.errors.rejectionMessage)
              }
              helperText={
                formik.touched.rejectionMessage &&
                formik.errors.rejectionMessage
              }
              margin="dense"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogType(null)} color="error">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary">
              Submit
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Accept Dialog (Confirmation only) */}
      <Dialog
        open={dialogType === "accept"}
        onClose={() => setDialogType(null)}
      >
        <DialogTitle>Confirm Acceptance</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to <strong>accept</strong>{" "}
            <em>{institution?.name}</em>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogType(null)} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleAccept} variant="contained" color="success">
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default InstitutionActionButtons;
