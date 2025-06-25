import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useState } from "react";
import FeildShower from "../FeildShower";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import HelpTooltip from "../HelpToolTip";
import Container from "@mui/material/Container";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";

// icon
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DownloadIcon from "@mui/icons-material/Download";
import validationSchemas, {
  fallbackSchema,
  maxYear,
  minYear,
} from "./validationSchemas";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { useFormik } from "formik";
import { UpdateNewFile, UploadFile } from "@/lib/axiosApiServices";

/* Icon ends */

export default function BasicEligibility() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(1);
  const dispatch = useDispatch();
  const isUpload = useSelector((state) => state.unibasic.isUpload);
  const requiredFields = ["doeotuDate", "doeotu", "bostugrad"];

  const formik = useFormik({
    initialValues: {
      doeotu: null,
      doeotuFileSize: 2, // size in the MB
      doeotuFileId: null,
      doeotuFileUrl: null,
      doeotuDate: null,
      bostugrad: "",
      startYear1: null,
      startYear2: null,
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: fallbackSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  const {
    values,
    touched,
    errors,
    handleChange,
    handleBlur,
    setFieldValue,
    setFieldTouched,
  } = formik;

  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };
  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) =>
      count + (values[field] !== null && values[field] !== "" ? 1 : 0),
    0
  );

  const minStartYear1 = values?.doeotuDate
    ? dayjs(values.doeotuDate).add(2, "year").startOf("year")
    : dayjs(minYear); // if minYear is already a Day.js object; if not, convert

  const minStartYear2 = values?.doeotuDate
    ? dayjs(values.doeotuDate).add(2, "year").startOf("year")
    : dayjs(minYear); // if minYear is already a Day.js object; if not, convert

  const downloadPDF = () => {
    const link = document.createElement("a");
    link.href = `https://naacweb-dcstaging.hyderabad.cdac.in/University-Affidavit.doc`; // Replace with your actual PDF URL
    link.download = "University-Affidavit.doc"; // Rename the downloaded file (optional)
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // file releted functions

  const handleFileSelect = (file, error, fieldName) => {
    if (error) {
      formik.setFieldError(fieldName, error);
      formik.setFieldValue(fieldName, null);
    } else if (file) {
      const isPdf =
        file.type === "application/pdf" &&
        file.name.toLowerCase().endsWith(".pdf");
      if (!isPdf) {
        formik.setFieldError(fieldName, "Only PDF files are allowed");
        formik.setFieldValue(fieldName, null);
      } else {
        formik.setFieldValue(fieldName, file);
      }
    }
  };

  const handleFileClear = (fieldName) => {
    formik.setFieldValue(`${fieldName}`, null);
    formik.setFieldValue(`${fieldName}FileId`, null);
    formik.setFieldValue(`${fieldName}FileUrl`, null);
  };

  const handleUploadSuccess = (response, fieldName) => {
    if (response?.data?.mediaId) {
      console.log("mediaid", response?.data?.mediaId);
      formik.setFieldValue(`${fieldName}FileId`, response?.data?.mediaId);
      formik.setFieldValue(
        `${fieldName}FileUrl`,
        MEDIA_VIEW_URL + response?.data?.previewUrl
      );
    }
    return;
  };

  const handleUpload = async (file, fieldName, instituteDetails) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", "testing");
    // formData.append('userId', instituteDetails.id);
    // console.log('fomrData', formData);
    const existingMediaId = formik.values?.[`${fieldName}FileId`];
    const UpdatedFormData = new FormData();
    if (existingMediaId) {
      UpdatedFormData.append("file", file);
      UpdatedFormData.append("mediaVersionId", existingMediaId);
    }
    try {
      const res = existingMediaId
        ? await UpdateNewFile(UpdatedFormData) // update existing file
        : await UploadFile(formData);
      if (res?.status === 200 || res?.success) {
        return res;
      } else {
        return {
          success: false,
          error: res?.message || "Unexpected server error.",
        };
      }
    } catch (error) {
      console.error("Upload error:", error);

      showSnackbar(
        error?.response?.data?.message ||
          (error?.response?.status === 401
            ? "Unauthorized. Please log in again."
            : error?.message || "File upload failed."),
        "error"
      );

      return {
        success: false,
      };
    }
  };

  return (
    <Box>
      <FeildShower
        title="1. Basic Eligibility"
        answered={answered}
        total={total}
      />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              1.1 There is a copy of Affidavit, please refer to the Affidavit
              and read the content before proceeding and you would be required
              to submit at the end of the registration.
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box>
              <Button
                variant="contained"
                sx={{
                  height: "43px",

                  padding: 2.5,
                  backgroundColor: "#d2dfff",
                  borderRadius: "10px",
                  color: "#162f6a",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#c0d0ff",
                  },
                  gap: 1,
                }}
                onClick={downloadPDF}
                startIcon={<DownloadIcon color="primary" />}
              >
                <Typography
                  sx={{
                    fontFamily: "'Noto Sans', Helvetica, sans-serif",
                    fontSize: "18px",
                    fontWeight: 400,
                    letterSpacing: "0.5px",
                    lineHeight: "24.3px",
                  }}
                >
                  Download Template
                </Typography>
              </Button>
            </Box>
          </Grid>
          <Grid size={12}>
            <Typography variant="h6">
              1.2 Date of establishment of the University {requireSpan()}
              <HelpTooltip title="(Upload University Grants Commission's approval letter and University Act or any other approval" />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <DatePicker
              views={["year", "month"]}
              label="Select date (MM-YYYY)"
              openTo="year"
              value={values?.doeotuDate}
              onChange={(value) => {
                setFieldValue("doeotuDate", value);
                setFieldTouched("doeotuDate", true, true);
              }}
              onBlur={handleBlur}
              minDate={minYear}
              maxDate={maxYear}
              renderInput={(params) => (
                <TextField
                  autoComplete="off"
                  {...params}
                  placeholder="Select date (MM-YYYY)"
                  name="doeotuDate"
                  error={touched?.doeotuDate && Boolean(errors?.doeotuDate)}
                  helperText={touched?.doeotuDate && errors?.doeotuDate}
                  variant="outlined"
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: "24px",
                      borderRadius: "12px", // Rounded corners
                      paddingRight: "8px",
                    },
                    "& .MuiInputBase-input": {
                      padding: "10px 14px",
                    },
                    "& .MuiSvgIcon-root": {
                      color: "#162f6a", // Calendar icon color
                    },
                  }}
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                />
              )}
            />
            {touched?.doeotuDate && errors?.doeotuDate && (
              <Typography color="error">{errors?.doeotuDate}</Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              display={"flex"}
              alignItems="center"
              justifyContent={"flex-start"}
            >
              <MuiFileUploadComponent
                name={"doeotu"}
                value={values?.doeotu}
                onClear={() => {
                  dispatch(setUploadFileTitle(false));
                  handleFileClear("doeotu");
                }}
                acceptedFileTypes=".pdf"
                onFileSelect={(file, error) => {
                  handleFileSelect(file, error, "doeotu");
                  if (file != null) {
                    dispatch(setUploadFileTitle(true));
                  }
                }}
                onUpload={async (file) => {
                  const response = await handleUpload(file, "doeotu");
                  if (response?.success) {
                    handleUploadSuccess(response, "doeotu");
                    dispatch(setUploadFileTitle(false));
                    return response;
                  }
                }}
                maxFileSizeMB={values.doeotuFileSize}
                fullWidth
                fError={errors?.doeotu}
                onBlur={handleBlur}
                title={"Choose a file"}
              />
            </Box>
            {isUpload && (
              <Box
                sx={{
                  color: "red",
                }}
              >
                Click the upload icon to upload the PDF.
              </Box>
            )}
          </Grid>
          <Grid size={12}>
            <FormControl>
              <Typography id="demo-bostugrad" variant="h6">
                Whether the University has record of atleast two batches of
                students graduated?
                {requireSpan()}
              </Typography>
              <RadioGroup
                row
                name="bostugrad"
                value={values?.bostugrad}
                onChange={handleChange}
                onBlur={handleBlur}
                sx={{ mt: 2, color: "grey" }}
              >
                <FormControlLabel
                  value="yes"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="Yes"
                />
                <FormControlLabel
                  value="no"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="No"
                />
              </RadioGroup>
              {touched?.bostugrad && errors?.bostugrad && (
                <Typography color="error">{errors?.bostugrad}</Typography>
              )}
            </FormControl>
          </Grid>
          {values?.bostugrad === "yes" && (
            <>
              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of latest Batch" />
                </Box>
                <DatePicker
                  views={["year"]}
                  label="Year1"
                  value={values?.startYear1}
                  onChange={(val) => {
                    setFieldValue("startYear1", val);
                  }}
                  disabled={!touched?.doeotuDate}
                  minDate={minStartYear1}
                  maxDate={maxYear}
                  enableAccessibleFieldDOMStructure={false} // 👈 Required to use classic TextField
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      autoComplete: "off",
                      inputProps: {
                        readOnly: true, // 👈 Disable typing
                      },
                    },
                  }}
                  sx={{
                    maxWidth: "100px",
                    backgroundColor: "#D2DFFF",
                  }}
                />

                {touched?.startYear1 && errors?.startYear1 && (
                  <Typography color="error">{errors?.startYear1}</Typography>
                )}
              </Grid>

              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of second latest Batch" />
                </Box>
                <DatePicker
                  views={["year"]}
                  label="Year2"
                  value={values?.startYear2}
                  onChange={(val) => {
                    setFieldValue("startYear2", val);
                  }}
                  disabled={!touched?.doeotuDate}
                  onBlur={handleBlur}
                  minDate={minStartYear2}
                  maxDate={maxYear}
                  enableAccessibleFieldDOMStructure={false} // 👈 Required to use classic TextField
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      autoComplete: "off",
                      inputProps: {
                        readOnly: true, // 👈 Disable typing
                      },
                    },
                  }}
                  sx={{
                    maxWidth: "100px",
                    backgroundColor: "#D2DFFF",
                  }}
                  s
                />
                {touched?.startYear2 && errors?.startYear2 && (
                  <Typography color="error">{errors?.startYear2}</Typography>
                )}
              </Grid>
            </>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
