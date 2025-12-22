import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useEffect, useState, useRef, useMemo } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import HelpTooltip from "../HelpToolTip";
import Container from "@mui/material/Container";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useTheme } from "@mui/material/styles";

import { fallbackSchema, maxDate, minYear } from "../validationSchemas";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import dayjs from "dayjs";
import { useSelector } from "react-redux";
import { useFormik } from "formik";
import { textField } from "../../../styles/TextFieldStyle";
import YearDropdown from "@/components/CustomInput/YearDropdown";
import { setBasicEligibility } from "../formikHelpers";
import ClarifiableField from "@/components/Clarification/ClarifiableField";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";
import {
  buildClarificationData,
  useClarificationMapper,
} from "@/components/Clarification/clarificationMapper";
import { clarificationStep1 } from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { deepMerge } from "@/components/Clarification/clarificationConstants";
import NaaCLoader from "@/components/NaaCLoader";
import { useTranslation } from "react-i18next";

/* Icon ends */

export default function BasicEligibilityCollege({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const isUpload = useSelector((state) => state.unibasic.isUpload);
  const { clarificationId } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(false);

  /** Track which clarification is active */
  const [activeClarificationField, setActiveClarificationField] =
    useState(null);

  const [clarificationDialog, setClarificationDialog] = useState({
    open: false,
    fieldName: "",
    label: "",
    message: "",
  });

  const openClarificationDialog = (fieldName, label) => {
    setActiveClarificationField(fieldName);

    const existing = formik.values.clarificationData?.[fieldName];

    setClarificationDialog({
      open: true,
      fieldName,
      label,
      message: existing?.clarificationMessage || "",
    });
  };

  /** Mapping for payload creation */
  const clarificationFieldPathMap = {
    doeotu: "establishmentInfo.establishmentDocument",
    doeotuDate: "establishmentInfo.establishmentDate",
    startYear1: "graduationRecord.latestGraduationYear",
    startYear2: "graduationRecord.secondLatestGraduationYear",
    recordsAvailable: "graduationRecord.recordsAvailable",
  };
  const closeClarificationDialog = () => {
    setClarificationDialog((prev) => ({ ...prev, open: false }));
    setActiveClarificationField(null);
  };

  const getClarificationPayload = useClarificationMapper(
    clarificationFieldPathMap
  );

  /** Save clarification dialog */
  const saveClarificationMessage = async () => {
    const { fieldName: field, message } = clarificationDialog;

    if (!field) return;

    let newClarificationData = { ...formik.values.clarificationData };

    if (!message?.trim()) {
      newClarificationData[field] = {
        isClarificationRequired: false,
        clarificationMessage: "",
      };
    } else {
      newClarificationData[field] = {
        isClarificationRequired: true,
        clarificationMessage: message,
      };
    }

    await formik.setFieldValue("clarificationData", newClarificationData);

    const savePayload = getClarificationPayload(newClarificationData);
    setPayload(savePayload);

    closeClarificationDialog();
  };

  /** Formik */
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
      recordsAvailable: "",
      clarificationData: {},
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: fallbackSchema,
    onSubmit: () => {},
  });

  const { values, touched, errors } = formik;

  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };
  const handleSubmit = async () => {
    setLoading(true);
    const merged = deepMerge(clarificationData, payload);

    try {
      const res = await clarificationStep1(
        merged,
        clarificationId,
        institutionData?.instituteId
      );

      handlePreClarificationAll(clarificationId);

      notify({
        message: `${res?.message || "Success"}`,
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "center" },
      });

      setPayload(null);
    } catch (err) {
      notify({
        message: err?.response?.data?.message || err?.message,
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "center" },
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

  /** Load preview data */
  useEffect(() => {
    if (!formik.values.bostugrad) {
      formik.setFieldValue("bostugrad", "yes");
    }

    if (previewData?.basicEligibility) {
      setBasicEligibility(formik, previewData.basicEligibility);
    }
  }, [previewData]);

  /** Load clarification data **/
  useEffect(() => {
    if (clarificationData) {
      const newClarificationData = buildClarificationData(
        clarificationData,
        clarificationFieldPathMap
      );
      formik.setFieldValue("clarificationData", newClarificationData);
    }
  }, [clarificationData]);

  // =============== START CLARIFICATION LOCK LOGIC ===============
  const clarificationLocks = useMemo(() => {
    const cData = formik.values.clarificationData || {};

    // Helper to check if clarification is active
    const isLocked = (key) => cData[key]?.isClarificationRequired === true;

    // --- 1.3 Logic ---
    // Parent: recordsAvailable (Radio)
    // Children: startYear1, startYear2 (Dropdowns)

    const is13ParentActive = isLocked("recordsAvailable");
    const is13ChildActive = isLocked("startYear1") || isLocked("startYear2");

    return {
      section1_3: {
        lockParent: is13ChildActive, // Lock Radio if any year has clarification
        lockChild: is13ParentActive, // Lock Years if Radio has clarification
      },
    };
  }, [formik.values.clarificationData]);
  // =============== END CLARIFICATION LOCK LOGIC ===============

  /** For scrolling to field */
  const fieldIdToRefKeyMap = {
    establishmentDocument: "doeotu",
    establishmentDate: "doeotuDate",
    latestGraduationYear: "startYear1",
    secondLatestGraduationYear: "startYear2",
    recordsAvailable: "recordsAvailable",
  };

  const fieldRefs = useRef({});

  useEffect(() => {
    if (!targetField || !targetField.sectionKey || !targetField.fieldId) {
      return;
    }

    if (targetField.sectionKey !== "basicEligibility") return;

    const refKey = fieldIdToRefKeyMap[targetField.fieldId];
    if (!refKey) return;

    const isConditional = ["startYear1", "startYear2"].includes(refKey);

    if (isConditional && formik.values.bostugrad !== "yes") {
      formik.setFieldValue("bostugrad", "yes");
      return;
    }

    const timer = setTimeout(() => {
      const el = fieldRefs.current[refKey];
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.style.transition = "background-color 0.5s";
        el.style.backgroundColor = "#E8EAFC"; 
        el.style.borderRadius = "12px";
        el.style.padding = "12px";
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [targetField, formik.values.bostugrad]);

  return (
    <Box>
      {loading && <NaaCLoader />}
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              1.2 {t("Month_and_Year_of_Establishment_of_the_College")}{" "}
              {requireSpan()}
              <HelpTooltip title="(Upload University Grants Commission's approval letter and University Act or any other approval" />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box ref={(el) => (fieldRefs.current["doeotuDate"] = el)}>
              <ClarifiableField
                dataQuery="basicEligibility.establishmentInfo.establishmentDate"
                clarificationQuery="basicEligibility.establishmentInfo.establishmentDate"
                fieldName="doeotuDate"
                fieldLabel="Month and Year of Establishment"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <DatePicker
                  disabled={clarificationId}
                  fullWidth
                  views={["year", "month"]}
                  label={`${t("Select_Date")} (MM-YYYY)`}
                  name="doeotuDate"
                  value={values.doeotuDate ? dayjs(values.doeotuDate) : null}
                  minDate={dayjs(minYear)}
                  maxDate={dayjs(maxDate)}
                  slotProps={{
                    textField: {
                      required: true,
                      size: "small",
                    },
                  }}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box ref={(el) => (fieldRefs.current["doeotu"] = el)}>
              <ClarifiableField
                dataQuery="basicEligibility.establishmentInfo.establishmentDocument"
                clarificationQuery="basicEligibility.establishmentInfo.establishmentDocument"
                fieldName="doeotu"
                fieldLabel="Document Establishment"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <Box
                  display={"flex"}
                  alignItems="center"
                  justifyContent={"flex-start"}
                >
                  <MuiFileUploadComponent
                    name={"doeotu"}
                    value={values?.doeotu}
                    onClear={() => {}}
                    acceptedFileTypes=".pdf"
                    onFileSelect={(file, error) => {}}
                    onUpload={async (file) => {}}
                    maxFileSizeMB={values.doeotuFileSize}
                    fullWidth
                    fError={
                      errors?.doeotuFileId ||
                      (isUpload && `Click the upload icon to upload the PDF.`)
                    }
                    title={"Choose a file"}
                    mediaId={values.doeotuFileId || ""}
                    formik={formik}
                    disabled={true}
                  />
                </Box>
              </ClarifiableField>
            </Box>
          </Grid>

          {/* 1.3 Two batches */}
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["recordsAvailable"] = el)}>
              <FormControl fullWidth>
                <Typography variant="h6">
                  1.3{" "}
                  {t(
                    "Whether_the_University_has_record_of_atleast_two_batches_of_students_graduated?"
                  )}
                  ? {requireSpan()}
                </Typography>

                {/* <ClarifiableField
                  fieldName="recordsAvailable"
                  fieldLabel={t("Has two batches of graduates")}
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                  dataQuery="basicEligibility.graduationRecord.recordsAvailable"
                  clarificationQuery="basicEligibility.graduationRecord.recordsAvailable"
                  // ADDED LOCK: Disable if children have clarification
                  isClarificationDisabled={
                    clarificationLocks.section1_3.lockParent
                  }
                > */}
                <RadioGroup
                  row
                  name="bostugrad"
                  value={values.bostugrad || ""}
                  onChange={(e) => {
                    formik.setFieldValue("recordsAvailable", e.target.value);
                    formik.setFieldValue("bostugrad", e.target.value);
                  }}
                  sx={{ mt: 2, color: "grey" }}
                  disabled={clarificationId}
                >
                  <FormControlLabel
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Yes")}
                    disabled={clarificationId}
                  />
                  <FormControlLabel
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("No")}
                    disabled={clarificationId}
                  />
                </RadioGroup>
                {/* </ClarifiableField> */}

                {touched.recordsAvailable && errors.recordsAvailable && (
                  <Typography color="error">
                    {errors.recordsAvailable}
                  </Typography>
                )}
              </FormControl>
            </Box>
          </Grid>
          {values?.bostugrad === "yes" && (
            <>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Box ref={(el) => (fieldRefs.current["startYear1"] = el)}>
                  <Box>
                    <HelpTooltip title="Year of graduation of latest Batch" />
                  </Box>
                  <ClarifiableField
                    dataQuery="basicEligibility.graduationRecord.latestGraduationYear"
                    clarificationQuery="basicEligibility.graduationRecord.latestGraduationYear"
                    fieldName="startYear1"
                    fieldLabel="Academic Year1"
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                    // ADDED LOCK: Disable if parent has clarification
                    isClarificationDisabled={
                      clarificationLocks.section1_3.lockChild
                    }
                  >
                    <YearDropdown
                      name="startYear1"
                      label={t("Acadamic_Year_One")}
                      value={values?.startYear1}
                      minYear={Number(dayjs(values.doeotuDate).format("YYYY"))}
                      error={touched.startYear1 && Boolean(errors.startYear1)}
                      helperText={touched.startYear1 && errors.startYear1}
                      sx={textField}
                      disabled={clarificationId}
                      required
                    />{" "}
                  </ClarifiableField>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Box ref={(el) => (fieldRefs.current["startYear2"] = el)}>
                  <Box>
                    <HelpTooltip title="Year of graduation of second latest Batch" />
                  </Box>
                  <ClarifiableField
                    dataQuery="basicEligibility.graduationRecord.secondLatestGraduationYear"
                    clarificationQuery="basicEligibility.graduationRecord.secondLatestGraduationYear"
                    fieldName="startYear2"
                    fieldLabel="Academic Year2"
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                    // ADDED LOCK: Disable if parent has clarification
                    isClarificationDisabled={
                      clarificationLocks.section1_3.lockChild
                    }
                  >
                    <YearDropdown
                      name="startYear2"
                      label={t("Acadamic_Year_Two")}
                      value={values?.startYear2}
                      minYear={Number(dayjs(values.doeotuDate).format("YYYY"))}
                      maxYear={values?.startYear2}
                      sx={textField}
                      disabled={clarificationId}
                      required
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
                loading={loading}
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
