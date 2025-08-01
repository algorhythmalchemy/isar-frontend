import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import { useSelector } from "react-redux";
import Box from "@mui/system/Box";
import IconButton from "@mui/material/IconButton";

import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import Grid from "@mui/system/Grid";
import SelectDropdown from "@/components/SelectDropdown";
import { styeleTextDropdwon } from "@/styles/TextFieldStyle";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";

const validationSchema = Yup.object({
  numberOfDays: Yup.string().required(
    "Selection for number days to give Ectention is  required"
  ),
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
    },
    validationSchema,
    validateOnBlur: true,
    validateOnChange: true,

    onSubmit: (values) => {
      let payload = {
        numberOfDays: values?.numberOfDays,
      };
      finalSubmit(payload);
    },
  });

  const finalSubmit = () => {
    setLoading(true);
    handleClose();
    setLoading(false);
    // api Calla
  };

  const handleClose = () => {
    setOpen(false);
    clearData();
  };

  return (
    <React.Fragment>
      <Dialog
        open={open}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="xs"
        fullWidth
      >
        <Box
          display="flex"
          alignItems={"baseline"}
          justifyContent={"space-between"}
          sx={{
            bgcolor: "#dfe6fd",
            color: "#1b2f75",
            borderRadius: 2,
            fontWeight: 600,
            px: 2,
            py: 1,
          }}
        >
          <Typography variant="body1">{`Give Extention For ${institutionData?.firstName}`}</Typography>

          <IconButton onClick={handleClose} color="error">
            <CloseIcon />
          </IconButton>
        </Box>
        <DialogContent>
          {/* <DialogContentText id="alert-dialog-description">
            {JSON.stringify(data)}
          </DialogContentText> */}
          <Grid container spacing={2}>
            <Grid size={12}>
              <SelectDropdown
                fullwidth
                name="numberOfDays"
                placeholder="Select Number Of Days"
                label="Select Number of Days"
                value={formik?.values?.numberOfDays || ""}
                onChange={formik?.handleChange}
                onBlur={formik?.handleBlur}
                error={
                  formik?.touched?.numberOfDays && formik?.errors?.numberOfDays
                }
                options={[
                  {
                    label: "Select Number of Days",
                    value: "",
                    disabled: true,
                  },
                  ...Array.from({ length: 15 }, (_, i) => {
                    const day = i + 1;
                    return {
                      label: `${day} ${day === 1 ? "Day" : "Days"}`,
                      value: `${day} ${day === 1 ? "Day" : "Days"}`,
                    };
                  }),
                ]}
                sx={{
                  ...styeleTextDropdwon,
                  width: { xs: "100%", sm: "100%", md: "100%" },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                  },
                }}
                size="small"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={formik.handleSubmit}
            autoFocus
            variant="contained"
            color="success"
            loading={loading}
            disabled={formik.isSubmitting || !formik.dirty}
          >
            {t("Extend")}
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
