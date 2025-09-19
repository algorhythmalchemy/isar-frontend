import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useEffect, useState, useRef } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import HelpTooltip from "../HelpToolTip";
import Container from "@mui/material/Container";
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
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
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

  const formik = useFormik({
    initialValues: {
      doeotu: null,
      doeotuFileSize: 2,
      doeotuFileId: null,
      doeotuFileUrl: null,
      doeotuDate: null,
      bostugrad: "",
      startYear1: null,
      startYear2: null,
      clarificationData: {},
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: fallbackSchema,
    onSubmit: (values) => {},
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
      }
    }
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
                  // label="Select date (MM-YYYY)"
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
          <Grid size={{ xs: 12 }}>
            <Box ref={(el) => (fieldRefs.current["bostugrad"] = el)}>
              <FormControl>
                <Typography id="demo-bostugrad" variant="h6">
                  1.3{" "}
                  {t(
                    "Whether_the_University_has_record_of_atleast_two_batches_of_students_graduated?"
                  )}
                  {requireSpan()}
                </Typography>
                <RadioGroup
                  row
                  name="bostugrad"
                  value={values?.bostugrad}
                  sx={{ mt: 2, color: "grey" }}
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
                {touched?.bostugrad && errors?.bostugrad && (
                  <Typography color="error">{errors?.bostugrad}</Typography>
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
                  >
                    <YearDropdown
                      name="startYear1"
                      label={t("Acadamic_Year_One")}
                      value={values?.startYear1}
                      minYear={Number(dayjs(values.doeotuDate).format("YYYY"))}
                      maxYear={values?.startYear1}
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
