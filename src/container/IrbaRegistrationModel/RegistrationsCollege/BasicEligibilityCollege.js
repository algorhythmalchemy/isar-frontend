import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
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
import { fallbackSchema, maxYear, minYear } from "./validationSchemas";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { useFormik } from "formik";
import { textField } from "../TextFieldStyle";
import YearDropdown from "@/components/CustomInput/YearDropdown";
import PopupDialog from "@/container/Auth/PoppupDialog";
import { setBasicEligibility } from "../formikHelpers";
import { useSnackbarContext } from "@/context/SnackBarContext";
import {
  submitCollegeStep1,
  UpdateNewFile,
  UploadFile,
} from "@/lib/axiosApiServices";

/* Icon ends */

export default function BasicEligibilityCollege({
  previewData,
  clarificationId,
  requireToUpadte,
}) {
  const instituteDetails = useSelector(
    (state) => state.institute.instituteDetails
  );

  const theme = useTheme();
  const dispatch = useDispatch();
  const isUpload = useSelector((state) => state.unibasic.isUpload);
  const [openPopup, setOpenPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupTitle, setPopupTitle] = useState("Notice");
  const requiredFields = ["doeotuDate", "doeotu", "bostugrad"];
  const { showSnackbar } = useSnackbarContext();
  const [fieldEstablishmentInfoDate, setFieldEstablishmentInfoDate] = useState(
    {}
  );
  const [fieldEstablishmentInfoDocument, setFieldEstablishmentInfoDocument] =
    useState({});
  const [fieldEstablishmentInfoYear1, setFieldEstablishmentInfoYear1] =
    useState({});
  const [fieldEstablishmentInfoYear2, setfieldEstablishmentInfoYear2] =
    useState({});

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
      alert("submit");
      console.log(values);

      const basicEligibility = {
        establishmentInfo: {
          establishmentDocument: {
            token: formik.values?.doeotuFileId || "",
            purpose: "establishmentDocument",
          },
          establishmentDate: formik.values.doeotuDate
            ? dayjs(formik.values.doeotuDate).format("MM-YYYY")
            : "",
        },
        graduationRecord: {
          isRecordsAvailable: formik.values.bostugrad === "yes",
          latestGraduationYear:
            formik.values.bostugrad === "yes" && formik.values.startYear1
              ? dayjs(formik.values.startYear1).format("YYYY")
              : "",
          secondLatestGraduationYear:
            formik.values.bostugrad === "yes" && formik.values.startYear2
              ? dayjs(formik.values.startYear2).format("YYYY")
              : "",
        },
      };
      saveBasicEligibilityData(basicEligibility);
      console.log("Payload for Step 0 (basicEligibility):", basicEligibility);
      // addBasicInformation({ basicEligibility }); // send to backend
      setActiveStep((prev) => prev + 1); // move to next step
    },
  });

  const saveBasicEligibilityData = async (payload) => {
    console.log(instituteDetails);
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep1 = await submitCollegeStep1(
        instituteDetails?.id,
        payload
      );
      console.log("saveDataStep1", saveDataStep1);
    } catch (err) {
      console.error("Error saving step 1 data:", err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };

  const {
    values,
    touched,
    errors,
    handleChange,
    handleBlur,
    setFieldValue,
    setFieldTouched,
  } = formik;

  useEffect(() => {
    if (requireToUpadte && Object.keys(requireToUpadte).length !== 0) {
      setFieldEstablishmentInfoDate(
        requireToUpadte?.establishmentInfo?.establishmentDate
      );

      setFieldEstablishmentInfoDocument(
        requireToUpadte?.establishmentInfo?.establishmentDocument
      );

      setFieldEstablishmentInfoYear1(
        requireToUpadte?.graduationRecord?.latestGraduationYear
      );

      setfieldEstablishmentInfoYear2(
        requireToUpadte?.graduationRecord?.secondLatestGraduationYear
      );
    }
  }, [requireToUpadte]);

  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };
  let total = requiredFields.length;
  let answered = requiredFields.reduce(
    (count, field) =>
      count + (values[field] !== null && values[field] !== "" ? 1 : 0),
    0
  );
  const initialDate = values?.doeotuDate ? new Date(values.doeotuDate) : null;
  const minStartYear1 = values?.doeotuDate
    ? dayjs(values.doeotuDate).add(2, "year").startOf("year")
    : dayjs(minYear); // if minYear is already a Day.js object; if not, convert

  const minStartYear2 = values?.doeotuDate
    ? dayjs(values.doeotuDate).add(2, "year").startOf("year")
    : dayjs(minYear); // if minYear is already a Day.js object; if not, convert

  const downloadPDF = () => {
    const link = document.createElement("a");
    link.href = `https://naacweb-dcstaging.hyderabad.cdac.in/College-Affidavit.doc`; // Replace with your actual PDF URL
    link.download = "College-Affidavit.doc"; // Rename the downloaded file (optional)
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const showMobileConflictPopup = () => {
    setPopupTitle(
      "Whether the College has record of atleast two batches of students graduated?"
    );
    setPopupMessage("You are not eligible for submission.");
    setOpenPopup(true);
  };
  const handleChangeForNo = (event) => {
    const value = event.target.value;
    formik.setFieldValue("bostugrad", value); // Update Formik
    if (value === "no") {
      showMobileConflictPopup(); // Show popup only if 'no' is selected
    }
  };
  useEffect(() => {
    if (!formik.values.bostugrad) {
      formik.setFieldValue("bostugrad", "yes");
    }
    if (previewData) {
      if (previewData?.basicEligibility)
        setBasicEligibility(formik, previewData.basicEligibility);
    }
  }, [previewData]);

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
      <PopupDialog
        open={openPopup}
        onClose={() => setOpenPopup(false)}
        title={popupTitle}
        message={popupMessage}
      />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              1.1 Institutions are required to submit an Affidavit related to
              submission of valid data for IRBA and ISAR. You are required to
              submit the signed copy of the Affidavit at the end of the IRBA
              submission. Please read the Affidavit before proceeding further.
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box>
              <Button
                onClick={downloadPDF}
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
              1.2 Date of establishment of the College {requireSpan()}
              <HelpTooltip title="(Upload University Grants Commission's approval letter and University Act or any other approval" />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              disabled={
                clarificationId ||
                !fieldEstablishmentInfoDate?.isClarificationRequired
              }
              autoComplete="off"
              required
              label="Select date (MM-YYYY)"
              name="doeotuDate"
              type="month"
              value={values?.doeotuDate}
              onChange={handleChange}
              onBlur={handleBlur}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                htmlInput: {
                  max: maxYear,
                },
              }}
              placeholder="MM-YYYY"
              helperText={touched?.doeotuDate && errors?.doeotuDate}
              error={touched.doeotuDate && Boolean(errors.doeotuDate)}
              sx={textField}
              fullWidth
            />
            <Typography
              sx={{
                color: "red",
              }}
            >
              {fieldEstablishmentInfoDate?.clarificationMessage}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Box
              display={"flex"}
              alignItems="center"
              justifyContent={"flex-start"}
            >
              <MuiFileUploadComponent
                disabled={
                  clarificationId ||
                  !fieldEstablishmentInfoDocument?.isClarificationRequired
                }
                name={"doeotu"}
                value={values?.doeotu}
                onClear={() => {
                  handleFileClear("doeotu");
                  dispatch(setUploadFileTitle(false));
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
                fError={
                  errors?.doeotuFileId ||
                  (isUpload && `Click the upload icon to upload the PDF.`)
                }
                onBlur={handleBlur}
                title={"Choose a file"}
                mediaId={values.doeotuFileId || ""}
                formik={formik}
              />
              <Typography
                sx={{
                  color: "red",
                }}
              >
                {fieldEstablishmentInfoDocument?.clarificationMessage}
              </Typography>
            </Box>
          </Grid>

          <Grid size={12}>
            <FormControl>
              <Typography id="demo-bostugrad" variant="h6">
                1.3 Whether the College has record of atleast two batches of
                students graduated?
                {requireSpan()}
              </Typography>
              <RadioGroup
                row
                name="bostugrad"
                value={values?.bostugrad}
                onChange={handleChangeForNo}
                onBlur={handleBlur}
                sx={{ mt: 2, color: "grey" }}
              >
                <FormControlLabel
                  disabled={clarificationId}
                  value="yes"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="Yes"
                />
                <FormControlLabel
                  disabled={clarificationId}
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
                <YearDropdown
                  disabled={
                    clarificationId ||
                    !fieldEstablishmentInfoYear1?.isClarificationRequired
                  }
                  name="startYear1"
                  label="Academic Year1"
                  value={values?.startYear1}
                  onChange={(val) => {
                    console.log("values of the date", val);
                    setFieldValue("startYear1", val);
                  }}
                  minYear={minStartYear1}
                  maxYear={maxYear}
                  error={touched.startYear1 && Boolean(errors.startYear1)}
                  helperText={touched.startYear1 && errors.startYear1}
                  sx={textField}
                  required
                />
                <Typography
                  sx={{
                    color: "red",
                  }}
                >
                  {fieldEstablishmentInfoYear1?.clarificationMessage}
                </Typography>
              </Grid>

              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of second latest Batch" />
                </Box>
                <YearDropdown
                  disabled={
                    clarificationId ||
                    !fieldEstablishmentInfoYear2?.isClarificationRequired
                  }
                  name="startYear2"
                  label="Academic Year2"
                  value={values?.startYear2}
                  onChange={(val) => {
                    console.log("values of the date", val);
                    setFieldValue("startYear2", val);
                  }}
                  minYear={minStartYear2}
                  maxYear={maxYear}
                  error={touched.startYear2 && Boolean(errors.startYear2)}
                  helperText={touched.startYear2 && errors.startYear2}
                  sx={textField}
                  required
                />
                <Typography
                  sx={{
                    color: "red",
                  }}
                >
                  {fieldEstablishmentInfoYear2?.clarificationMessage}
                </Typography>
              </Grid>
            </>
          )}

          <Grid
            container
            justifyContent="center"
            sx={{ mt: 2 }}
            size={{ xs: 12 }}
          >
            <Grid item>
              <Button
                disabled={clarificationId}
                variant="contained"
                color="warning"
                onClick={() => {
                  const basicEligibility = {
                    establishmentInfo: {
                      establishmentDocument: {
                        token: formik.values?.doeotuFileId || "",
                        purpose: "establishmentDocument",
                      },
                      establishmentDate: formik.values.doeotuDate
                        ? dayjs(formik.values.doeotuDate).format("MM-YYYY")
                        : "",
                    },
                    graduationRecord: {
                      isRecordsAvailable: formik.values.bostugrad === "yes",
                      latestGraduationYear:
                        formik.values.bostugrad === "yes" &&
                        formik.values.startYear1
                          ? dayjs(formik.values.startYear1).format("YYYY")
                          : "",
                      secondLatestGraduationYear:
                        formik.values.bostugrad === "yes" &&
                        formik.values.startYear2
                          ? dayjs(formik.values.startYear2).format("YYYY")
                          : "",
                    },
                  };
                  saveBasicEligibilityData(basicEligibility, instituteDetails);
                }}
              >
                Update
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
