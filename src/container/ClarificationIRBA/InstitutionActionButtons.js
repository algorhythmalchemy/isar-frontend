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
  Box,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  STATUS_CLARIFICATIONS,
  STATUS_INSTITUTE,
} from "@/components/Clarification/clarificationConstants";
import { statusForAssignedInstitutes } from "@/lib/axiosApiServices";
import { useDispatch, useSelector } from "react-redux";
import { setLoader } from "@/store/uiHelperSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useRouter } from "next/router";
import routes from "@/utils/routes";
import { useTranslation } from "react-i18next";

const RejectionDialogSchema = Yup.object().shape({
  rejectionMessage: Yup.string()
    .trim()
    .required("Rejection reason is required"),
});

const InstitutionActionButtons = ({
  institution,
  getInitData,
  clarificationVer = 0,
}) => {
  const [dialogType, setDialogType] = useState(null); // 'accept' | 'reject'

  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const router = useRouter();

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

  const handleAction = (data, type, message) => {
    dispatch(setLoader(true));
    const payload = {
      rejectionMessage: message || "",
    };
    if (data?.status === STATUS_INSTITUTE?.INPROGRESS) {
      statusForAssignedInstitutes(data?.instituteId, type, payload)
        .then((res) => {
          if (res) {
            notify({
              message: `${res?.message}`,
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
            router.push(`${routes.IRBATABLE}`);
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
              "An unexpected server error occurred."
            }`,
            variant: "error",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    }
  };

  return (
    <Box>
      {institution.status === STATUS_INSTITUTE?.INPROGRESS && (
        <Grid container spacing={1}>
          <Grid size="auto">
            <Button
              sx={{ borderRadius: 2 }}
              variant="contained"
              size="medium"
              color="success"
              onClick={() => setDialogType("accept")}
            >
              {t("Accept")}
            </Button>
          </Grid>
          {clarificationVer === 3 && (
            <Grid size="auto">
              <Button
                sx={{ borderRadius: 2 }}
                variant="contained"
                size="medium"
                color="error"
                onClick={() => setDialogType("reject")}
              >
                {t("Reject")}
              </Button>
            </Grid>
          )}
        </Grid>
      )}

      {/* Reject Dialog (Formik) */}
      <Dialog open={dialogType === "reject"} fullWidth maxWidth="sm">
        <form onSubmit={formik.handleSubmit}>
          <DialogTitle>
            Provide Rejection Reason - {institution?.firstName}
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
              {t("Cancel")}
            </Button>
            <Button type="submit" variant="contained" color="primary">
              {t("Submit")}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Accept Dialog (Confirmation only) */}
      <Dialog
        open={dialogType === "accept"}
        onClose={() => setDialogType(null)}
      >
        <DialogTitle align="center">Confirm Acceptance</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to accept the IRBA application of &quot;
            <em>{institution?.firstName}</em> &quot;?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogType(null)} color="secondary">
            {t("Cancel")}
          </Button>
          <Button onClick={handleAccept} variant="contained" color="success">
            {t("Confirm")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default InstitutionActionButtons;
