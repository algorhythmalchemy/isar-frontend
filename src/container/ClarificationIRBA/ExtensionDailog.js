import * as React from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
  MenuItem,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { extendDateForClarification } from "@/lib/axiosApiServices";

const validationSchema = Yup.object({
  numberOfDays: Yup.number()
    .required("Please enter number of days")
    .min(0, "Number of days cannot be negative"),
  message: Yup.string().required("Message is required"),
});

export default function ExtensionDailog({ open, setOpen, data, clearData }) {
  const [loading, setLoading] = React.useState(false);
  const { t } = useTranslation();
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );

  const formik = useFormik({
    initialValues: {
      numberOfDays: "",
      message: "",
    },
    validationSchema,
    validateOnBlur: true,
    validateOnChange: true,

    onSubmit: (values) => {
      const payload = {
        daysToExtend: values.numberOfDays,
        coordinatorMessage: values.message,
      };
      finalSubmit(payload);
    },
  });

  const finalSubmit = async (payload) => {
    if (!institutionData) return;

    try {
      setLoading(true);
      console.log("Submitting:", payload);

      // ✅ Correct order: payload first
      const response = await extendDateForClarification(
        payload,
        institutionData?.instituteId,
        institutionData?.extensionId
      );

      console.log("Extension API response:", response);

      // ✅ Only open the success dialog if API call succeeds
      setOpenExtention(true);
    } catch (error) {
      console.error("Failed to extend clarification:", error);
      // TODO: Optionally show a toast or alert to the user here
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    clearData();
  };

  return (
    <React.Fragment>
      <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
        <DialogTitle
          sx={{
            backgroundColor: "#dfe6fd",
            color: "#1b2f75",
            fontWeight: 600,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
            py: 1,
          }}
        >
          <Typography variant="subtitle1">
            {`Give Extension for ${
              institutionData?.firstName ?? "Institution"
            }`}
          </Typography>
          <IconButton onClick={handleClose} color="error" size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <form onSubmit={formik.handleSubmit}>
          <DialogContent sx={{ pt: 2 }}>
            <TextField
              fullWidth
              name="numberOfDays"
              type="number"
              label="Number of Days"
              placeholder="Enter number of days"
              value={formik.values.numberOfDays}
              onChange={(e) => {
                const value = Math.max(0, parseInt(e.target.value || "0")); // prevent negative
                formik.setFieldValue("numberOfDays", value);
              }}
              onBlur={formik.handleBlur}
              error={
                formik.touched.numberOfDays &&
                Boolean(formik.errors.numberOfDays)
              }
              helperText={
                formik.touched.numberOfDays && formik.errors.numberOfDays
              }
              margin="normal"
              size="small"
              inputProps={{
                min: 0,
                inputMode: "numeric",
                pattern: "[0-9]*",
              }}
            />

            <TextField
              fullWidth
              multiline
              rows={3}
              name="message"
              label="Message"
              placeholder="Enter your reason or message here..."
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.message && Boolean(formik.errors.message)}
              helperText={formik.touched.message && formik.errors.message}
              margin="normal"
              size="small"
            />
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading || !formik.dirty || !formik.isValid}
              fullWidth
            >
              {loading ? "Submitting..." : t("Extend")}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </React.Fragment>
  );
}
