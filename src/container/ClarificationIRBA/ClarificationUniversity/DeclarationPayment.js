import React, { useEffect, useState, useRef } from "react";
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
import { useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { deepMerge } from "@/components/Clarification/clarificationConstants";
import NaaCLoader from "@/components/NaaCLoader";
import { useTranslation } from "react-i18next";

export default function DeclarationPayment({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(false);
  const { notify } = useNotifier();
  const { clarificationId, viewOnly } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );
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

  const { values } = formik;
  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };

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

    if (!field || !message?.trim()) {
      const removedClarificationData = {
        ...formik.values.clarificationData,
        [field]: {
          isClarificationRequired: false,
          clarificationMessage: "",
        },
      };

      // Update formik's state so the UI reflects the change
      await formik.setFieldValue("clarificationData", removedClarificationData);

      const savePayload = getClarificationPayload(removedClarificationData);

      setPayload(savePayload);

      closeClarificationDialog();

      return;
    }

    const newClarificationData = {
      ...formik.values.clarificationData,
      [field]: {
        isClarificationRequired: true,
        clarificationMessage: message,
      },
    };

    // Update formik's state so the UI reflects the change
    await formik.setFieldValue("clarificationData", newClarificationData);

    const savePayload = getClarificationPayload(newClarificationData);

    setPayload(savePayload);

    closeClarificationDialog();
  };

  const handleSubmit = async () => {
    setLoading(true);
    const merged = deepMerge(clarificationData, payload);

    try {
      const res = await clarificationStep4(
        merged,
        clarificationId,
        institutionData?.instituteId
      );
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
      setLoading(false);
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
    if (
      targetField &&
      targetField.sectionKey === "declarationAndPayment" &&
      targetField.fieldId
    ) {
      const formikFieldName = Object.keys(clarificationFieldPathMap).find(
        (key) => clarificationFieldPathMap[key] === targetField.fieldId
      );

      const targetElement =
        fieldRefs.current[formikFieldName || targetField.fieldId];

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
        targetElement.style.transition = "background-color 0.5s ease-in-out";
        targetElement.style.backgroundColor = "#E8EAFC";
        targetElement.style.borderRadius = "12px";
        targetElement.style.padding = "12px";
      }
    }
  }, [targetField]);

  return (
    <Box>
      {loading && <NaaCLoader />}
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              4.1{" "}
              {t(
                "Upload_a_filled_and_signed_Affidavit_as_per_the_template_provided"
              )}{" "}
              {requireSpan()}{" "}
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
                  dataQuery={`declarationAndPayment.affidavitDocument`}
                  clarificationQuery={`declarationAndPayment.affidavitDocument`}
                  fieldName="affidavitUgcOthr"
                  fieldLabel="Affidavit"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                >
                  <MuiFileUploadComponent
                    name={"affidavitUgcOthr"}
                    value={values?.affidavitUgcOthr}
                    onClear={() => {}}
                    acceptedFileTypes={values?.affidavitUgcOthrFileType}
                    onFileSelect={(file, error) => {}}
                    onUpload={async (file) => {}}
                    maxFileSizeMB={values?.affidavitUgcOthrFileSize}
                    fullWidth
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
            <Typography variant="h6">
              4.2 {t("GST_Number")} ({t("If_applicable")})
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box ref={(el) => (fieldRefs.current["gstNumber"] = el)}>
              <ClarifiableField
                dataQuery={`declarationAndPayment.gstNumber`}
                clarificationQuery={`declarationAndPayment.gstNumber`}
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
                {t("save")}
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
