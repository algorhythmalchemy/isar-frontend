import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import * as Yup from "yup";

// icon
import DownloadIcon from "@mui/icons-material/Download";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { useFormik } from "formik";
import {
  clarificationMessageStyle,
  textAreaStyle,
  textField,
} from "../../TextFieldStyle";
import PopupDialog from "@/container/Auth/PoppupDialog";
import { setBasicEligibility } from "../../formikHelpers";
import { useSnackbarContext } from "@/context/SnackBarContext";
import {
  submitCollegeStep1,
  submitStep1Status,
  UpdateNewFile,
  UploadFile,
} from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import FormHelperText from "@mui/material/FormHelperText";
import MenuItem from "@mui/material/MenuItem";
import { formatToMonthInput } from "@/utils/helper";
import { useRouter } from "next/router";
import FeildShower from "../../FeildShower";
import HelpTooltip from "../../HelpToolTip";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import { maxDate, minYear } from "../validationSchemas";
import CommonMessageBox from "../../CommonMessageBox";
import { hasClarificationMessage } from "@/utils/constant";
import { useTranslation } from "react-i18next";

/* Icon ends */
const getAcademicYearOptions = () => {
  const today = dayjs();
  const currentYear = today.year();

  // Cutoff is May 31st. Month is 0-indexed, so May is 4.
  const cutoffDate = dayjs().month(4).date(31);

  if (today.isAfter(cutoffDate)) {
    // Current date is ON or AFTER May 31st
    // Example: July 2025 -> show [2025, 2024, 2023]
    return [currentYear, currentYear - 1, currentYear - 2];
  } else {
    // Current date is BEFORE May 31st
    // Example: April 2025 -> show [2024, 2023, 2022]
    return [currentYear - 1, currentYear - 2, currentYear - 3];
  }
};

const academicYearOptions = getAcademicYearOptions();

export default function BasicEligibilityCollege({
  previewData,
  clarificationId,
  requireToUpadte,
  onUpdate,
  setExpandedIndex,
  summaryData,
  status,
  setUIsUpadte,
}) {
  const { userInfo } = useAuth();
  const router = useRouter();

  const userRegId = userInfo?.family_name;

  const theme = useTheme();
  const { t } = useTranslation();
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
  const { notify } = useNotifier();

  const institutionId = userInfo?.instituteId;

  useEffect(() => {
    if (!router.isReady) return;

    const attemptScroll = () => {
      const rawHash = window.location.hash;
      if (!rawHash) return;

      const hash = rawHash.substring(1); // remove #

      const match = summaryData.find((item) => item?.fieldId == hash);
      if (match) {
        setExpandedIndex(0);
      }

      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    };

    attemptScroll();
  }, [router.isReady, router.asPath]);

  const dynamicSchema = Yup.object({
    doeotuDateClarificationResponse: Yup.string().when([], {
      is: () => fieldEstablishmentInfoDate.isClarificationRequired,
      then: () =>
        Yup.string()
          .min(5, t("Clarification response must be at least 5 characters"))
          .max(500, t("Clarification response cannot exceed 500 characters"))
          .required(t("Clarification response is required")),
      otherwise: () => Yup.string().notRequired(),
    }),

    doeotuClarificationResponse: Yup.string().when([], {
      is: () => fieldEstablishmentInfoDocument.isClarificationRequired,
      then: () =>
        Yup.string()
          .min(5, t("Clarification response must be at least 5 characters"))
          .max(500, t("Clarification response cannot exceed 500 characters"))
          .required(t("Clarification response is required")),
      otherwise: () => Yup.string().notRequired(),
    }),

    startYear1ClarificationResponse: Yup.string().when([], {
      is: () => fieldEstablishmentInfoYear1.isClarificationRequired,
      then: () =>
        Yup.string()
          .min(5, t("Clarification response must be at least 5 characters"))
          .max(500, t("Clarification response cannot exceed 500 characters"))
          .required("Clarification response is required"),
      otherwise: () => Yup.string().notRequired(),
    }),

    startYear2ClarificationResponse: Yup.string().when([], {
      is: () => fieldEstablishmentInfoYear2.isClarificationRequired,
      then: () =>
        Yup.string()
          .min(5, t("Clarification response must be at least 5 characters"))
          .max(500, t("Clarification response cannot exceed 500 characters"))
          .required(t("Clarification response is required")),
      otherwise: () => Yup.string().notRequired(),
    }),

    doeotuFileId: Yup.string().required(t("File is required")),

    doeotuDate: Yup.string()
      .required(t("Date is required"))
      .nullable()
      .matches(/^(0[1-9]|1[0-2])-\d{4}$/, t("Invalid date format")),

    bostugrad: Yup.string().required(t("This field is required")),

    startYear1: Yup.string()
      .nullable()
      .when("bostugrad", {
        is: "yes",
        then: (schema) =>
          schema
            .required(t("Academic Year 1 is required."))
            .test(
              t("is-after-establishment"),
              t("Year 1 must be >= 2 years after establishment."),
              function (value) {
                const { doeotuDate } = this.parent;
                if (!value || !doeotuDate) return true;
                const selectedYear = parseInt(value, 10);
                const minAllowedYear = dayjs(doeotuDate, "MM-YYYY").year() + 2;
                return selectedYear >= minAllowedYear;
              }
            )
            .test(
              t("is-greater-than-year2"),
              t("Academic Year 1 must be greater than Academic Year 2."),
              function (value) {
                const { startYear2 } = this.parent;
                if (!value || !startYear2) return true;
                return parseInt(value, 10) > parseInt(startYear2, 10);
              }
            ),
        otherwise: (schema) => schema.nullable(),
      }),

    startYear2: Yup.string()
      .nullable()
      .when("bostugrad", {
        is: "yes",
        then: (schema) =>
          schema
            .required(t("Academic Year 2 is required."))
            .test(
              t("is-after-establishment"),
              t("Year 2 must be >= 2 years after establishment."),
              function (value) {
                const { doeotuDate } = this.parent;
                if (!value || !doeotuDate) return true;
                const selectedYear = parseInt(value, 10);
                const minAllowedYear = dayjs(doeotuDate, "MM-YYYY").year() + 2;
                return selectedYear >= minAllowedYear;
              }
            )
            .test(
              t("is-not-same-as-year1"),
              t("Academic Years cannot be the same."),
              function (value) {
                const { startYear1 } = this.parent;
                if (!value || !startYear1) return true;
                return value !== startYear1;
              }
            ),
        otherwise: (schema) => schema.nullable(),
      }),
  });
  const formik = useFormik({
    initialValues: {
      doeotu: null,
      doeotuClarificationResponse: "",
      doeotuFileSize: 2,
      doeotuFileId: null,
      doeotuFileUrl: null,
      doeotuDate: null,
      doeotuDateClarificationResponse: "",
      bostugrad: "",
      startYear1: null,
      startYear1ClarificationResponse: "",
      startYear2: null,
      startYear2ClarificationResponse: "",
    },
    validationSchema: dynamicSchema, // your Yup schema
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: (values) => {
      const basicEligibility = {
        establishmentInfo: {
          establishmentDocument: {
            fileId: formik.values?.doeotuFileId || "",
            purpose: "establishmentDocument",
          },
          establishmentDate: formik.values.doeotuDate,
        },
        graduationRecord: {
          isRecordsAvailable: formik.values.bostugrad === "yes",
          latestGraduationYear:
            formik.values.bostugrad === "yes" && formik.values.startYear1,

          secondLatestGraduationYear:
            formik.values.bostugrad === "yes" && formik.values.startYear2,
        },
      };
      // console.log(basicEligibility);
      saveBasicEligibilityData(basicEligibility, userRegId);
    },
  });

  const UpdateMeassageResponse = async () => {
    const payload = {
      establishmentInfo: {
        establishmentDocument: {
          clarificationMessage:
            fieldEstablishmentInfoDocument?.clarificationMessage,
          isClarificationRequired:
            fieldEstablishmentInfoDocument?.isClarificationRequired,
          clarificationResponse: formik.values.doeotuClarificationResponse,
        },
        establishmentDate: {
          clarificationMessage:
            fieldEstablishmentInfoDate?.clarificationMessage,
          isClarificationRequired:
            fieldEstablishmentInfoDate?.isClarificationRequired,
          clarificationResponse: formik.values.doeotuDateClarificationResponse,
        },
      },
      graduationRecord: {
        latestGraduationYear: {
          clarificationMessage:
            fieldEstablishmentInfoYear1?.clarificationMessage,
          isClarificationRequired:
            fieldEstablishmentInfoYear1?.isClarificationRequired,
          clarificationResponse: formik.values.startYear1ClarificationResponse,
        },
        secondLatestGraduationYear: {
          clarificationMessage:
            fieldEstablishmentInfoYear2?.clarificationMessage,
          isClarificationRequired:
            fieldEstablishmentInfoYear2?.isClarificationRequired,
          clarificationResponse: formik.values.startYear2ClarificationResponse,
        },
      },
    };

    try {
      if (clarificationId === undefined) {
        throw new Error(t("clarification ID is required"));
      }
      const data = await submitStep1Status(
        clarificationId,
        payload,
        userInfo?.instRole == "hei" ? "institution" : userInfo?.instRole,
        institutionId
      );
      onUpdate();
      setUIsUpadte("basic deatils");

      notify({
        message: t(`Successfully Updated`),
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          t("An unexpected server error occurred.")
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const saveBasicEligibilityData = async (payload, userRegId) => {
    try {
      if (userRegId === undefined) {
        throw new Error(t("Institute ID is required"));
      }
      const saveDataStep1 = await submitCollegeStep1(userRegId, payload);

      notify({
        message: saveDataStep1.message || t(`Successfully Updated`),
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      UpdateMeassageResponse();
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          t("An unexpected server error occurred.")
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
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

      setFieldValue(
        "doeotuDateClarificationResponse",
        requireToUpadte?.establishmentInfo?.establishmentDate
          ?.clarificationResponse
      );

      setFieldEstablishmentInfoDocument(
        requireToUpadte?.establishmentInfo?.establishmentDocument
      );

      setFieldValue(
        "doeotuClarificationResponse",
        requireToUpadte?.establishmentInfo?.establishmentDocument
          ?.clarificationResponse
      );

      setFieldEstablishmentInfoYear1(
        requireToUpadte?.graduationRecord?.latestGraduationYear
      );

      setFieldValue(
        "startYear1ClarificationResponse",
        requireToUpadte?.graduationRecord?.latestGraduationYear
          ?.clarificationResponse
      );

      setfieldEstablishmentInfoYear2(
        requireToUpadte?.graduationRecord?.secondLatestGraduationYear
      );

      setFieldValue(
        "startYear2ClarificationResponse",
        requireToUpadte?.graduationRecord?.secondLatestGraduationYear
          ?.clarificationResponse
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
    setPopupMessage(t("You are not eligible for submission."));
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
        formik.setFieldError(fieldName, t("Only PDF files are allowed"));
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
        ? await UpdateNewFile(UpdatedFormData) // update existing file
        : await UploadFile(formData);
      if (res?.status === 200 || res?.success) {
        return res;
      } else {
        return {
          success: false,
          error: res?.message || t("Unexpected server error."),
        };
      }
    } catch (error) {
      console.error("Upload error:", error);

      showSnackbar(
        error?.response?.data?.message ||
          (error?.response?.status === 401
            ? t("Unauthorized. Please log in again.")
            : error?.message || t("File upload failed.")),
        "error"
      );

      return {
        success: false,
      };
    }
  };

  const handleYear1Change = (event) => {
    const year1 = event.target.value;
    setFieldValue("startYear1", year1);

    // Auto-fill Year 2
    if (year1) {
      const year2 = String(parseInt(year1, 10) - 1);
      setFieldValue("startYear2", year2);
    } else {
      setFieldValue("startYear2", null);
    }
  };

  return (
    <Box>
      {/* <FeildShower
        title="1. Basic Eligibility"
        answered={answered}
        total={total}
      /> */}
      <PopupDialog
        open={openPopup}
        onClose={() => setOpenPopup(false)}
        title={popupTitle}
        message={popupMessage}
      />
      <form onSubmit={formik.handleSubmit} noValidate>
        <Container sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <Typography variant="h6">
                1.1{" "}
                {t(
                  "Institutions are required to submit an Affidavit related to submission of valid data for IRBA and ISAR You are required to submit the signed copy of the Affidavit at the end of the IRBA submission Please read the Affidavit before proceeding further"
                )}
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
                    {t("Download Template")}
                  </Typography>
                </Button>
              </Box>
            </Grid>
            <Grid size={12}>
              <Typography variant="h6">
                1.2 {t("Month_and_Year_of_Establishment_of_the_College")}{" "}
                {requireSpan()}
                <HelpTooltip title="(Upload University Grants Commission's approval letter and University Act or any other approval" />
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              {/* <TextField
                disabled={!fieldEstablishmentInfoDate?.isClarificationRequired}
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
              /> */}

              <DatePicker
                disabled={
                  !fieldEstablishmentInfoDate?.isClarificationRequired || status
                }
                views={["year", "month"]} // 👈 Allows only Month-Year selection
                // label="Select date (MM-YYYY)"
                label={`${t("Select_Date")} (MM-YYYY)`}
                name="doeotuDate"
                value={
                  values.doeotuDate
                    ? dayjs(formatToMonthInput(values.doeotuDate))
                    : null
                }
                onChange={(value) => {
                  const formatted = value ? dayjs(value).format("MM-YYYY") : "";
                  formik.setFieldValue("doeotuDate", formatted);
                }}
                format="MM-YYYY"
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
                    error: Boolean(
                      formik.touched.doeotuDate && formik.errors.doeotuDate
                    ),
                    size: "small",
                    style: textField,
                  },
                }}
              />

              {fieldEstablishmentInfoDate?.isClarificationRequired &&
              !status ? (
                <>
                  <Typography sx={clarificationMessageStyle}>
                    Clarification Requested:{" "}
                    {fieldEstablishmentInfoDate?.clarificationMessage}
                  </Typography>
                  <FormControl
                    fullWidth
                    error={
                      touched.doeotuDateClarificationResponse &&
                      Boolean(errors.doeotuDateClarificationResponse)
                    }
                  >
                    <TextField
                      required={
                        fieldEstablishmentInfoDate.isClarificationRequired
                      }
                      sx={textAreaStyle}
                      label={t("Clarification_Message")}
                      name="doeotuDateClarificationResponse"
                      multiline
                      rows={2} // You can adjust this number based on the desired height
                      value={formik.values.doeotuDateClarificationResponse}
                      onChange={(e) => {
                        formik.setFieldValue(
                          "doeotuDateClarificationResponse",
                          e.target.value
                        );
                      }}
                      onBlur={handleBlur}
                      error={
                        touched.doeotuDateClarificationResponse &&
                        Boolean(errors.doeotuDateClarificationResponse)
                      }
                      helperText={
                        touched.doeotuDateClarificationResponse &&
                        errors.doeotuDateClarificationResponse
                      }
                    />
                  </FormControl>
                </>
              ) : fieldEstablishmentInfoDate?.isClarificationRequired &&
                status ? (
                <CommonMessageBox
                  message={fieldEstablishmentInfoDate?.clarificationMessage}
                  reply={formik?.values?.doeotuDateClarificationResponse}
                />
              ) : null}
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
              <Box
                display={"flex"}
                alignItems="center"
                justifyContent={"flex-start"}
              >
                <MuiFileUploadComponent
                  disabled={
                    !fieldEstablishmentInfoDocument?.isClarificationRequired ||
                    status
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
              </Box>

              {fieldEstablishmentInfoDocument?.isClarificationRequired &&
              !status ? (
                <>
                  <Typography sx={clarificationMessageStyle}>
                    Clarification Requested:{" "}
                    {fieldEstablishmentInfoDocument?.clarificationMessage}
                  </Typography>
                  <FormControl
                    error={
                      touched.doeotuClarificationResponse &&
                      Boolean(errors.doeotuClarificationResponse)
                    }
                  >
                    <TextField
                      required={
                        fieldEstablishmentInfoDocument.isClarificationRequired
                      }
                      sx={textAreaStyle}
                      label={t("Clarification_Message")}
                      name="doeotuClarificationResponse"
                      multiline
                      rows={2} // You can adjust this number based on the desired height
                      value={formik.values.doeotuClarificationResponse}
                      onChange={(e) => {
                        formik.setFieldValue(
                          "doeotuClarificationResponse",
                          e.target.value
                        );
                      }}
                      error={
                        touched.doeotuClarificationResponse &&
                        Boolean(errors.doeotuClarificationResponse)
                      }
                      helperText={
                        touched.doeotuClarificationResponse &&
                        errors.doeotuClarificationResponse
                      }
                    />
                  </FormControl>
                </>
              ) : fieldEstablishmentInfoDocument?.isClarificationRequired &&
                status ? (
                <CommonMessageBox
                  message={fieldEstablishmentInfoDate?.clarificationMessage}
                  reply={formik?.values?.doeotuClarificationResponse}
                />
              ) : null}
            </Grid>

            <Grid size={12}>
              <FormControl>
                <Typography id="demo-bostugrad" variant="h6">
                  1.3
                  {t(
                    "Whether_the_College_has_record_of_atleast_two_batches_of_students_graduated"
                  )}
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
                    disabled={true}
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Yes")}
                  />
                  <FormControlLabel
                    disabled={true}
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("No")}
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

                  {/* <YearDropdown
                  disabled={
                    !fieldEstablishmentInfoYear1?.isClarificationRequired
                  }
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
                /> */}
                  <Grid item xs={12} md={6}>
                    <FormControl
                      fullWidth
                      required
                      error={touched.startYear1 && Boolean(errors.startYear1)}
                    >
                      <InputLabel id="startYear1-label">
                        {t("latest batch")}
                      </InputLabel>
                      <Select
                        disabled={
                          !fieldEstablishmentInfoYear1?.isClarificationRequired ||
                          status
                        }
                        labelId="startYear1-label"
                        name="startYear1"
                        value={values.startYear1 || ""}
                        label=" First latest Batch"
                        onChange={handleYear1Change}
                        onBlur={() =>
                          formik.setFieldTouched("startYear1", true)
                        }
                        sx={{ width: "200px" }}
                      >
                        {/* The options are now fixed based on the current date */}
                        {academicYearOptions.map((year) => (
                          <MenuItem key={year} value={String(year)}>
                            {year}
                          </MenuItem>
                        ))}
                      </Select>
                      {/* The error message from Yup will appear here if validation fails */}
                      <FormHelperText>
                        {touched.startYear1 && errors.startYear1}
                      </FormHelperText>
                    </FormControl>
                  </Grid>

                  {fieldEstablishmentInfoYear1?.isClarificationRequired &&
                  !status ? (
                    <>
                      <Typography sx={clarificationMessageStyle}>
                        Clarification Requested:{" "}
                        {fieldEstablishmentInfoYear1?.clarificationMessage}
                      </Typography>
                      <FormControl
                        component="fieldset"
                        fullWidth
                        error={
                          touched.startYear1ClarificationResponse &&
                          Boolean(errors.startYear1ClarificationResponse)
                        }
                      >
                        <TextField
                          required={
                            fieldEstablishmentInfoYear1?.isClarificationRequired
                          }
                          sx={textAreaStyle}
                          label={t("Clarification_Message")}
                          name="startYear1ClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={formik.values.startYear1ClarificationResponse}
                          onChange={(e) => {
                            formik.setFieldValue(
                              "startYear1ClarificationResponse",
                              e.target.value
                            );
                          }}
                          error={
                            touched.startYear1ClarificationResponse &&
                            Boolean(errors.startYear1ClarificationResponse)
                          }
                          helperText={
                            touched.startYear1ClarificationResponse &&
                            errors.startYear1ClarificationResponse
                          }
                        />
                      </FormControl>
                    </>
                  ) : fieldEstablishmentInfoYear1?.isClarificationRequired &&
                    status ? (
                    <CommonMessageBox
                      message={
                        fieldEstablishmentInfoYear1?.clarificationMessage
                      }
                      reply={formik?.values?.startYear1ClarificationResponse}
                    />
                  ) : null}
                </Grid>

                <Grid>
                  <Grid item xs={12} md={6}>
                    <Box>
                      <HelpTooltip title="Year of graduation of second latest Batch" />
                    </Box>
                    <FormControl
                      fullWidth
                      required
                      error={touched.startYear1 && Boolean(errors.startYear1)}
                    >
                      <InputLabel id="startYear1-label">
                        {t("Second latest batch")}
                      </InputLabel>
                      <Select
                        disabled={
                          !fieldEstablishmentInfoYear2?.isClarificationRequired ||
                          status
                        }
                        labelId="startYear1-label"
                        name="startYear2"
                        value={values?.startYear2 || ""}
                        label=" Second latest Batch"
                        onChange={handleChange}
                        onBlur={() =>
                          formik.setFieldTouched("startYear2", true)
                        }
                        sx={{ width: "200px" }}
                      >
                        {/* The options are now fixed based on the current date */}
                        {academicYearOptions.map((year) => (
                          <MenuItem key={year} value={String(year)}>
                            {year}
                          </MenuItem>
                        ))}
                      </Select>
                      {/* The error message from Yup will appear here if validation fails */}
                      <FormHelperText>
                        {touched.startYear2 && errors.startYear2}
                      </FormHelperText>
                    </FormControl>
                  </Grid>
                  {/* <YearDropdown
                  disabled={
                    !fieldEstablishmentInfoYear2?.isClarificationRequired
                  }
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
                /> */}
                  {fieldEstablishmentInfoYear2?.isClarificationRequired &&
                  !status ? (
                    <>
                      <Typography sx={clarificationMessageStyle}>
                        Clarification Requested:{" "}
                        {fieldEstablishmentInfoYear2?.clarificationMessage}
                      </Typography>
                      <FormControl
                        component="fieldset"
                        fullWidth
                        error={
                          touched.startYear2ClarificationResponse &&
                          Boolean(errors.startYear2ClarificationResponse)
                        }
                      >
                        <TextField
                          required={
                            fieldEstablishmentInfoYear2?.isClarificationRequired
                          }
                          sx={textAreaStyle}
                          label={t("Clarification_Message")}
                          name="startYear2ClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={formik.values.startYear2ClarificationResponse}
                          onChange={(e) => {
                            formik.setFieldValue(
                              "startYear2ClarificationResponse",
                              e.target.value
                            );
                          }}
                          error={
                            touched.startYear2ClarificationResponse &&
                            Boolean(errors.startYear2ClarificationResponse)
                          }
                          helperText={
                            touched.startYear2ClarificationResponse &&
                            errors.startYear2ClarificationResponse
                          }
                        />
                      </FormControl>
                    </>
                  ) : fieldEstablishmentInfoYear2?.isClarificationRequired &&
                    status ? (
                    <CommonMessageBox
                      message={
                        fieldEstablishmentInfoYear2?.clarificationMessage
                      }
                      reply={formik?.values?.startYear2ClarificationResponse}
                    />
                  ) : null}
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
                  type="submit"
                  variant="contained"
                  color="warning"
                  disabled={!hasClarificationMessage(summaryData) || status}
                >
                  {t("Update")}
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </form>
    </Box>
  );
}
