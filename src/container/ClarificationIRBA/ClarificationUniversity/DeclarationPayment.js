import React, { useEffect, useState, useRef } from "react";
import FeildShower from "../FeildShower";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { textField } from "../../../styles/TextFieldStyle";
import { useFormik } from "formik";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";
import { clarificationStep4 } from "@/lib/axiosApiServices";
import ClarifiableField from "@/components/Clarification/ClarifiableField";
import { fallbackSchema } from "../validationSchemas";
import {
  buildClarificationData,
  useClarificationMapper,
} from "@/components/Clarification/clarificationMapper";
import Button from "@mui/material/Button";
import { useDispatch, useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { setLoader } from "@/store/uiHelperSlice";
import { deepMerge } from "@/components/Clarification/clarificationConstants";

export default function DeclarationPayment({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const theme = useTheme();
  const [payload, setPayload] = useState(null);
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const { clarificationId, viewOnly } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  const requiredFields = ["affidavitUgcOthr", "gstNumber"];
  const formik = useFormik({
    initialValues: {
      affidavitUgcOthr: null,
      affidavitUgcOthrFileSize: 2,
      affidavitUgcOthrFileType: ".pdf",
      affidavitUgcOthrFileId: null,
      affidavitUgcOthrFileUrl: null,
      gstNumber: "",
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
    affidavitUgcOthr: "affidavitDocument",
    gstNumber: "gstNumber",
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

    const savePayload = getClarificationPayload(newClarificationData);
    setPayload(savePayload);
    // console.log("clarificationData", clarificationData);
    // console.log("savedPayload", savePayload);
    // const merged = deepMerge(clarificationData, savePayload);
    // console.log("merged Payload", JSON.stringify(merged, null, 2));
    // 3. Close dialog
    closeClarificationDialog();
  };

  const handleSubmit = async () => {
    dispatch(setLoader(true));
    try {
      const res = await clarificationStep4(payload, clarificationId);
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
  useEffect(() => {
    if (onUnsavedChanges) {
      // Inform the parent if there is a payload ready to be saved.
      onUnsavedChanges(payload !== null);
    }
  }, [payload, onUnsavedChanges]);

  useEffect(() => {
    if (previewData?.declarationAndPayment) {
      formik.setFieldValue("step3", previewData?.declarationAndPayment);

      formik.setFieldValue(
        "affidavitUgcOthrFileId",
        previewData?.declarationAndPayment?.affidavitDocument?.fileId || ""
      );
      formik.setFieldValue(
        "gstNumber",
        previewData?.declarationAndPayment?.gstNumber || ""
      );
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

  const fieldRefs = useRef({});

  useEffect(() => {
    // Check if the target is for this component
    if (
      targetField &&
      targetField.sectionKey === "declarationAndPayment" &&
      targetField.fieldId
    ) {
      const targetElement = fieldRefs.current[targetField.fieldId];

      if (targetElement) {
        // Scroll to the element
        targetElement.scrollIntoView({ behavior: "smooth", block: "center" });

        // Apply a temporary highlight
        targetElement.style.transition = "background-color 0.5s ease-in-out";
        targetElement.style.backgroundColor = "#fff9c4"; // Light yellow

        // Remove the highlight after 3 seconds
        // const timer = setTimeout(() => {
        //   if (targetElement) {
        //     targetElement.style.backgroundColor = "transparent";
        //   }
        // }, 3000);

        // return () => clearTimeout(timer); // Cleanup on unmount
      }
    }
  }, [targetField]); // Rerun when targetField changes

  return (
    <Box>
      <FeildShower
        title="4. Declaration & Payment"
        answered={answered}
        total={total}
      />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              4.1 Upload a filled and signed Affidavit as per the template
              provided {requireSpan()}{" "}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              display={"flex"}
              alignItems="center"
              justifyContent={"flex-start"}
            >
              <Box
                ref={(el) => (fieldRefs.current["affidavitUgcOthr"] = el)}
                width="100%"
              >
                <ClarifiableField
                  viewOnly={viewOnly}
                  fieldName="affidavitUgcOthr"
                  fieldLabel="Affidavit"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                >
                  <MuiFileUploadComponent
                    name={"affidavitUgcOthr"}
                    value={values?.affidavitUgcOthr}
                    onClear={() => {
                      handleFileClear(`affidavitUgcOthr`);
                    }}
                    acceptedFileTypes={values?.affidavitUgcOthrFileType}
                    onFileSelect={(file, error) => {
                      handleFileSelect(file, error, "affidavitUgcOthr");
                      if (file != null) {
                        dispatch(setUploadFileTitle(true));
                      }
                    }}
                    onUpload={async (file) => {
                      const response = await handleUpload(
                        file,
                        "affidavitUgcOthr"
                      );
                      if (response?.success) {
                        handleUploadSuccess(response, "affidavitUgcOthr");
                        dispatch(setUploadFileTitle(false));
                        return response;
                      }
                    }}
                    maxFileSizeMB={values?.affidavitUgcOthrFileSize}
                    fullWidth
                    fError={formik.errors.affidavitUgcOthrFileId}
                    onBlur={formik.handleBlur}
                    title={"Choose a file"}
                    mediaId={values.affidavitUgcOthrFileId || ""}
                    formik={formik}
                    disabled={clarificationId}
                  />
                </ClarifiableField>
              </Box>
            </Box>
          </Grid>

          <Grid size={12}>
            <Typography variant="h6">4.2 GST Number (if applicable)</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box ref={(el) => (fieldRefs.current["gstNumber"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="gstNumber"
                fieldLabel="GST number"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                {" "}
                <TextField
                  autoComplete="off"
                  fullWidth
                  placeholder="Enter GST number"
                  name="gstNumber"
                  value={values.gstNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.gstNumber && Boolean(errors.gstNumber)}
                  helperText={touched.gstNumber && errors.gstNumber}
                  size="medium"
                  sx={textField}
                  disabled={clarificationId}
                />
              </ClarifiableField>
            </Box>
          </Grid>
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
