import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useSelector } from "react-redux";
import Box from "@mui/system/Box";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";

import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import Grid from "@mui/system/Grid";
import SelectDropdown from "@/components/SelectDropdown";
import { styeleTextDropdwon } from "@/styles/TextFieldStyle";
import { useFormik } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  numberOfDays: Yup.string().required(
    "Selection for number days to give Ectention is  required"
  ),
});

export default function ExtensionDailog({ open, setOpen, data, clearData }) {
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );

  const formik = useFormik({
    initialValues: {
      numberOfDays: "",
    },
    validationSchema,
    onSubmit: (values) => {
      let payload = {
        numberOfDays: values?.numberOfDays,
      };
      finalSubmit(payload);
    },
  });

  const finalSubmit = () => {
    handleClose();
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
        maxWidth="md"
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
          <DialogContentText id="alert-dialog-description">
            {JSON.stringify(data)}
          </DialogContentText>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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
                  {
                    label: "3 Days",
                    value: "3 Days",
                  },
                  {
                    label: "5 Days",
                    value: "5 Days",
                  },
                  {
                    label: "7 Days",
                    value: "7 Days",
                  },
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
          <Button onClick={handleClose}>Disagree</Button>
          <Button onClick={formik.handleSubmit} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
