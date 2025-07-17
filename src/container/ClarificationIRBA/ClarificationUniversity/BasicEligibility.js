import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import FeildShower from "../FeildShower";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import HelpTooltip from "../HelpToolTip";
import Container from "@mui/material/Container";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useTheme } from "@mui/material/styles";

import DownloadIcon from "@mui/icons-material/Download";
import {
  fallbackSchema,
  maxDate,
  maxYear,
  minYear,
} from "../validationSchemas";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { textField } from "../../../styles/TextFieldStyle";
import YearDropdown from "@/components/CustomInput/YearDropdown";
import PopupDialog from "@/container/Auth/PoppupDialog";
import { useFormik } from "formik";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";
import { clarificationStep1 } from "@/lib/axiosApiServices";
import {
  buildClarificationData,
  useClarificationMapper,
} from "@/components/Clarification/clarificationMapper";
import ClarifiableField from "@/components/Clarification/ClarifiableField";
import { setBasicEligibility } from "../formikHelpers";
import { setLoader } from "@/store/uiHelperSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { deepMerge } from "@/components/Clarification/clarificationConstants";

/* Icon ends */

export default function BasicEligibility({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const isUpload = useSelector((state) => state.unibasic.isUpload);
  const { clarificationId, viewOnly } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  const [openPopup, setOpenPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupTitle, setPopupTitle] = useState("Notice");
  const requiredFields = ["doeotuDate", "doeotu", "bostugrad"];
  const [payload, setPayload] = useState(null);

  const [clarificationDialog, setClarificationDialog] = useState({
    open: false,
    fieldName: "",
    label: "",
    message: "",
  });

  const openClarificationDialog = (fieldName, label) => {
    const existing = formik.values.clarificationData?.[fieldName];
    setClarificationDialog({
      open: true,
      fieldName,
      label,
      message: existing?.clarificationMessage || "",
    });
  };

  const clarificationFieldPathMap = {
    doeotu: "establishmentInfo.establishmentDocument",
    doeotuDate: "establishmentInfo.establishmentDate",
    startYear1: "graduationRecord.latestGraduationYear",
    startYear2: "graduationRecord.secondLatestGraduationYear",
  };

  const closeClarificationDialog = () =>
    setClarificationDialog((prev) => ({ ...prev, open: false }));

  const getClarificationPayload = useClarificationMapper(
    clarificationFieldPathMap
  );

  const saveClarificationMessage = async () => {
    const field = clarificationDialog.fieldName;
    const message = clarificationDialog.message;

    if (!field || !message?.trim()) return;

    // 1. Update Formik state (optional for UI)
    await formik.setFieldValue(`clarificationData.${field}`, {
      isClarificationRequired: true,
      clarificationMessage: message,
    });

    // 2. Build payload using combined data (old + new message)
    const newClarificationData = {
      ...formik.values.clarificationData,
      [field]: {
        isClarificationRequired: true,
        clarificationMessage: message,
      },
    };

    const savedPayload = getClarificationPayload(newClarificationData);
    setPayload(savedPayload);
    // 3. Close dialog
    closeClarificationDialog();
  };

  const handleSubmit = async () => {
    dispatch(setLoader(true));
    const merged = deepMerge(clarificationData, payload);

    try {
      const res = await clarificationStep1(merged, clarificationId);
      handlePreClarificationAll(clarificationId);
      notify({
        message: `${res?.message || "Success"}`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
      setPayload(null);
    } catch (err) {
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
    } finally {
      dispatch(setLoader(false));
    }
  };

  const formik = useFormik({
    initialValues: {
      doeotu: "",
      doeotuFileSize: 2,
      doeotuFileId: null,
      doeotuFileUrl: null,
      doeotuDate: null,
      bostugrad: "",
      startYear1: "",
      startYear2: "",
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: fallbackSchema,
    onSubmit: (values) => {},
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
    : dayjs(minYear);

  const minStartYear2 = values?.doeotuDate
    ? dayjs(values.doeotuDate).add(2, "year").startOf("year")
    : dayjs(minYear);

  const downloadPDF = () => {
    const link = document.createElement("a");
    link.href = `https://naacweb-dcstaging.hyderabad.cdac.in/University-Affidavit.doc`;
    link.download = "University-Affidavit.doc";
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
    formik.setFieldValue("bostugrad", value);
    if (value === "no") {
      showMobileConflictPopup();
    }
  };

  useEffect(() => {
    if (onUnsavedChanges) {
      // Inform the parent if there is a payload ready to be saved.
      onUnsavedChanges(payload !== null);
    }
  }, [payload, onUnsavedChanges]);

  useEffect(() => {
    if (!formik.values.bostugrad) {
      formik.setFieldValue("bostugrad", "yes");
    }
    if (previewData) {
      if (previewData?.basicEligibility)
        setBasicEligibility(formik, previewData.basicEligibility);
    }
  }, [previewData]);

  useEffect(() => {
    if (clarificationData) {
      const newClarificationData = buildClarificationData(
        clarificationData,
        clarificationFieldPathMap
      );
      formik.setFieldValue(`clarificationData`, newClarificationData);
    }
  }, [clarificationData]);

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
      formik.setFieldValue(`${fieldName}FileId`, response?.data?.mediaId);
      formik.setFieldValue(
        `${fieldName}FileUrl`,
        MEDIA_VIEW_URL + response?.data?.previewUrl
      );
    }
    return;
  };

  const handleUpload = async (file, fieldName) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", "testing");
    const existingMediaId = formik.values?.[`${fieldName}FileId`];
    const UpdatedFormData = new FormData();
    if (existingMediaId) {
      UpdatedFormData.append("file", file);
      UpdatedFormData.append("mediaVersionId", existingMediaId);
    }
    try {
      const res = existingMediaId
        ? await UpdateNewFile(UpdatedFormData)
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
      return {
        success: false,
        error:
          error?.response?.status === 500
            ? "Server error (500). Please try again later."
            : error.message === "Network Error"
            ? "Network error. Check your internet connection."
            : "Something went wrong while uploading.",
      };
    }
  };

  const fieldIdToRefKeyMap = {
    establishmentDocument: "doeotu",
    establishmentDate: "doeotuDate",
    latestGraduationYear: "startYear1",
    secondLatestGraduationYear: "startYear2",
  };

  const fieldRefs = useRef({});
  useEffect(() => {
    if (!targetField || !targetField.sectionKey || !targetField.fieldId) {
      return;
    }

    if (targetField.sectionKey === "basicEligibility") {
      const refKey = fieldIdToRefKeyMap[targetField.fieldId];
      if (!refKey) return;

      const isConditionalField = ["startYear1", "startYear2"].includes(refKey);

      if (isConditionalField && formik.values.bostugrad !== "yes") {
        formik.setFieldValue("bostugrad", "yes");
        return;
      }

      const targetElement = fieldRefs.current[refKey];

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
        targetElement.style.transition = "background-color 0.5s ease-in-out";
        targetElement.style.backgroundColor = "#fff9c4";

        const timer = setTimeout(() => {
          if (targetElement) {
            targetElement.style.backgroundColor = "transparent";
          }
        }, 3000);

        return () => clearTimeout(timer);
      }
    }
  }, [targetField, formik.values.bostugrad]);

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
              1.1 There is a copy of Affidavit, please refer to the Affidavit
              and read the content before proceeding and you would be required
              to submit at the end of the registration.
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
              1.2 Date of establishment of the University {requireSpan()}
              <HelpTooltip title="(Upload University Grants Commission's approval letter and University Act or any other approval" />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box ref={(el) => (fieldRefs.current["doeotuDate"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="doeotuDate"
                fieldLabel="Date of Establishment"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <DatePicker
                  views={["year", "month"]}
                  label="Select date (MM-YYYY)"
                  name="doeotuDate"
                  value={values.doeotuDate ? dayjs(values.doeotuDate) : null}
                  onChange={(value) => {
                    formik.setFieldValue("doeotuDate", value);
                  }}
                  onBlur={() => formik.setFieldTouched("doeotuDate", true)}
                  minDate={dayjs(minYear)}
                  maxDate={dayjs(maxDate)}
                  slotProps={{
                    textField: {
                      required: true,
                      helperText:
                        formik.touched.doeotuDate && formik.errors.doeotuDate
                          ? formik.errors.doeotuDate
                          : " ",

                      size: "small",
                      style: textField,
                    },
                  }}
                  disabled={clarificationId}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              display={"flex"}
              alignItems="center"
              justifyContent={"flex-start"}
            >
              <Box
                ref={(el) => (fieldRefs.current["doeotu"] = el)}
                width="100%"
              >
                <ClarifiableField
                  viewOnly={viewOnly}
                  fieldName="doeotu"
                  fieldLabel="Choose a file"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                >
                  <MuiFileUploadComponent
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
                    disabled={clarificationId}
                  />
                </ClarifiableField>
              </Box>
            </Box>
          </Grid>
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["bostugrad"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="bostugrad"
                fieldLabel="Whether the University has record of atleast two batches
                  of students graduated?"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <FormControl>
                  <Typography id="demo-bostugrad" variant="h6">
                    1.3 Whether the University has record of atleast two batches
                    of students graduated?
                    {requireSpan()}
                  </Typography>
                  <RadioGroup
                    row
                    name="bostugrad"
                    value={values?.bostugrad}
                    onChange={handleChangeForNo}
                    onBlur={handleBlur}
                    sx={{ mt: 2, color: "grey" }}
                    disabled={clarificationId}
                  >
                    <FormControlLabel
                      value="yes"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="Yes"
                      disabled={clarificationId}
                    />
                    <FormControlLabel
                      value="no"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="No"
                      disabled={clarificationId}
                    />
                  </RadioGroup>
                  {touched?.bostugrad && errors?.bostugrad && (
                    <Typography color="error">{errors?.bostugrad}</Typography>
                  )}
                </FormControl>
              </ClarifiableField>
            </Box>
          </Grid>
          {values?.bostugrad === "yes" && (
            <>
              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of latest Batch" />
                </Box>
                <Box ref={(el) => (fieldRefs.current["startYear1"] = el)}>
                  <ClarifiableField
                    viewOnly={viewOnly}
                    fieldName="startYear1"
                    fieldLabel="Academic Year1"
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                  >
                    <YearDropdown
                      name="startYear1"
                      label="Academic Year1"
                      value={values?.startYear1}
                      onChange={(val) => {
                        setFieldValue("startYear1", val);
                      }}
                      minYear={minStartYear1}
                      maxYear={maxYear}
                      error={touched.startYear1 && Boolean(errors.startYear1)}
                      helperText={touched.startYear1 && errors.startYear1}
                      sx={textField}
                      required
                      disabled={clarificationId}
                    />
                  </ClarifiableField>
                </Box>
              </Grid>

              <Grid>
                <Box>
                  <HelpTooltip title="Year of graduation of second latest Batch" />
                </Box>
                <Box ref={(el) => (fieldRefs.current["startYear2"] = el)}>
                  <ClarifiableField
                    viewOnly={viewOnly}
                    fieldName="startYear2"
                    fieldLabel="Academic Year2"
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                  >
                    <YearDropdown
                      name="startYear2"
                      label="Academic Year2"
                      value={values?.startYear2}
                      onChange={(val) => {
                        setFieldValue("startYear2", val);
                      }}
                      minYear={minStartYear2}
                      maxYear={maxYear}
                      error={touched.startYear2 && Boolean(errors.startYear2)}
                      helperText={touched.startYear2 && errors.startYear2}
                      sx={textField}
                      required
                      disabled={clarificationId}
                    />
                  </ClarifiableField>
                </Box>
              </Grid>
            </>
          )}
          <Grid size={{ xs: 12 }}>
            <Box display={"flex"} justifyContent={"center"}>
              <Button
                onClick={handleSubmit}
                variant="contained"
                disabled={payload === null ? true : false}
              >
                {" "}
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
        <ClarificationDialog
          open={clarificationDialog.open}
          fieldLabel={clarificationDialog.label}
          value={clarificationDialog.message}
          onChange={(msg) =>
            setClarificationDialog((prev) => ({ ...prev, message: msg }))
          }
          onClose={closeClarificationDialog}
          onSubmit={saveClarificationMessage}
        />
      </Container>
    </Box>
  );
}
