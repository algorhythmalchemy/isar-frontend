import React, { useEffect, useState, useRef, useMemo } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import HelpTooltip from "../HelpToolTip";
import { styeleTextDropdwon, textField } from "../../../styles/TextFieldStyle";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import SelectDropdown from "@/components/SelectDropdown";
import InputAdornment from "@mui/material/InputAdornment";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import { DatePicker } from "@mui/x-date-pickers";
import { clarificationStep2University } from "@/lib/axiosApiServices";

import { useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useFormik } from "formik";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";

import ClarifiableField from "@/components/Clarification/ClarifiableField";
import { handleGeneralInfoUni, setBasicDetails } from "../formikHelpers";

import Button from "@mui/material/Button";
import {
  buildClarificationData,
  useClarificationMapperForUniGeneralInfo,
} from "@/components/Clarification/clarificationMapperForUniGeneralInfo";
import dayjs from "dayjs";
import { deepMerge } from "@/components/Clarification/clarificationConstants";
import NaaCLoader from "@/components/NaaCLoader";
import { useTranslation } from "react-i18next";

export default function GeneralInformation({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const theme = useTheme();
  const { notify } = useNotifier();
  const { t } = useTranslation();
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );
  const { clarificationId, viewOnly } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );

  const [clarificationDialog, setClarificationDialog] = useState({
    open: false,
    fieldName: "",
    label: "",
    message: "",
  });
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(false);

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
    // 2.1 - 2.5: Institution Details
    universityName: "institutionDetails.name",
    aisheCertificate: "institutionDetails.aisheCertificateDocument",
    addressLine1: "institutionDetails.addressLine1",
    addressLine2: "institutionDetails.addressLine2",
    state: "institutionDetails.state",
    district: "institutionDetails.district",
    city: "institutionDetails.townOrCity",
    pincode: "institutionDetails.pincode",
    location: "institutionDetails.locationType",
    website: "institutionDetails.websiteUrl",

    // 2.6: Communication Details (Head of Institution)
    instiHeadName: "communicationDetails.headOfInstitution",
    instiDesignation: "communicationDetails.headDesignation",
    instiAlternateMobile: "communicationDetails.alternateMobileNumber",
    instiAlternateEmail: "communicationDetails.alternateEmailId",

    // 2.7: Quality Assurance Details (IQAC)
    iqacName: "qualityAssuranceDetails.iqacDirectorName",
    iqacDesignation: "qualityAssuranceDetails.directorDesignation",
    iqacMobile: "qualityAssuranceDetails.primaryMobileNumber",
    iqacAlternateMobile: "qualityAssuranceDetails.alternateMobileNumber",
    iqacEmail: "qualityAssuranceDetails.officialEmailId",
    iqacAlternateEmail: "qualityAssuranceDetails.alternateEmailId",

    // 2.8 - 2.14: Classification & Type
    natureOfUniversityAct: "classification.natureByAct",
    specialStatus: "classification.specialStatus",
    natureByManagement: "classification.natureByManagement",
    genderSpecific: "classification.genderClassification",
    typeOfUniversity: "classification.type",
    specificType: "classification.discipline",

    // 2.12: Minority Status
    minorityStatusYes: "minorityStatus.minorityCertificateDocument",
    minorityStatus: "minorityStatus.minorityInstitution",

    // 2.15: Student Enrollment
    maleStudents: "studentEnrollment.male",
    femaleStudents: "studentEnrollment.female",
    transgenderStudents: "studentEnrollment.transgender",
    totalStudents: "studentEnrollment.total",

    // 2.16: Previous Accreditation
    "previouslyAccreditedYes[].cycle":
      "previousAccreditation.accreditationRecords[].cycle",
    "previouslyAccreditedYes[].grade":
      "previousAccreditation.accreditationRecords[].grade",
    "previouslyAccreditedYes[].cgpa":
      "previousAccreditation.accreditationRecords[].cgpa",
    "previouslyAccreditedYes[].declarationDate":
      "previousAccreditation.accreditationRecords[].declarationDate",
  };

  const closeClarificationDialog = () => {
    setClarificationDialog((prev) => ({ ...prev, open: false }));
  };

  const getClarificationPayload = useClarificationMapperForUniGeneralInfo(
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
      const res = await clarificationStep2University(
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

  const formik = useFormik({
    initialValues: {
      universityName: "",
      aisheId: "", // disabled field
      aisheCertificate: null,
      aisheCertificateFileSize: 2,
      aisheCertificateFileType: ".pdf",
      aisheCertificateFileId: null,
      aisheCertificateFileUrl: null,
      addressLine1: "",
      addressLine2: "",
      state: "",
      district: "",
      city: "",
      pincode: "",
      location: "",
      // 2.6
      instiHeadName: "",
      instiDesignation: "",
      instiRegisteredMobile: "", // disabled field
      instiAlternateMobile: "",
      instiRegisteredEmail: "", // disabled field
      instiAlternateEmail: "",

      iqacName: "",
      iqacDesignation: "",
      iqacMobile: "",
      iqacAlternateMobile: "",
      iqacEmail: "",
      iqacAlternateEmail: "",
      website: "",
      natureOfUniversityAct: "",
      specialStatus: "",
      natureByManagement: "",
      genderSpecific: "",
      minorityInstitution: "",
      minorityStatus: "",
      minorityStatusYes: null,
      minorityStatusFileSize: 2,
      minorityStatusYesFileId: null,
      minorityStatusYesFileUrl: null,
      typeOfUniversity: "",
      specificType: "",

      maleStudents: "",
      femaleStudents: "",
      transgenderStudents: "",
      totalStudents: "", // calculated

      previouslyAccredited: true,
      previouslyAccreditedYes: [],
    },
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: (values) => {},
  });

  const { values, setFieldValue } = formik;
  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };

  useEffect(() => {
    if (
      values?.previouslyAccredited === "yes" &&
      values?.previouslyAccreditedYes.length === 0
    ) {
      setFieldValue("previouslyAccreditedYes", [
        {
          cycle: "",
          grade: "",
          cgpa: "",
          declarationDate: null,
        },
      ]);
    }

    if (formik.values?.previouslyAccredited === "no") {
      setFieldValue("previouslyAccreditedYes", []);
    }
  }, [formik.values?.previouslyAccredited]);

  const handlePreData = async () => {
    await handleGeneralInfoUni(formik, previewData.generalInformation);
  };

  useEffect(() => {
    if (onUnsavedChanges) {
      // Inform the parent if there is a payload ready to be saved.
      onUnsavedChanges(payload !== null);
    }
  }, [payload, onUnsavedChanges]);

  useEffect(() => {
    if (previewData?.generalInformation) {
      setBasicDetails(formik, previewData?.basicDetails);
      handlePreData();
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

  // =============== START CLARIFICATION LOCK LOGIC ===============
  const clarificationLocks = useMemo(() => {
    const cData = formik.values.clarificationData || {};

    // Helper to check if clarification is active
    const isLocked = (key) => cData[key]?.isClarificationRequired === true;

    // --- 2.12 Minority Status Logic ---
    const isMinorityParentActive = isLocked("minorityStatus");
    const isMinorityChildActive = isLocked("minorityStatusYes");
    const isGenderParentActive = isLocked("genderSpecific");
    const isGenderChildActive =
      isLocked("maleStudents") ||
      isLocked("femaleStudents") ||
      isLocked("transgenderStudents");

    return {
      minorityStatus: {
        lockParent: isLocked("minorityStatusYes"),
        lockChild: isLocked("minorityStatus"),
      },
      // New logic for Gender vs Student counts
      genderStats: {
        lockParent:
          isLocked("maleStudents") ||
          isLocked("femaleStudents") ||
          isLocked("transgenderStudents"),
        lockChild: isLocked("genderSpecific"),
      },
    };
  }, [formik.values.clarificationData]);
  // =============== END CLARIFICATION LOCK LOGIC ===============

  const fieldRefs = useRef({});

  useEffect(() => {
    if (
      !targetField ||
      targetField.sectionKey !== "generalInformation" ||
      !targetField.fieldId
    ) {
      return;
    }

    // MAP API Path -> JSX Ref Name
    const getRefKey = (id) => {
      // 1. Basic Fields
      if (id.endsWith("institutionDetails.name")) return "name";
      if (id.endsWith("aisheCertificateDocument"))
        return "aisheCertificateDocument";
      if (id.endsWith("addressLine1")) return "addressLine1";
      if (id.endsWith("addressLine2")) return "addressLine2";
      if (id.endsWith("state")) return "state";
      if (id.endsWith("district")) return "district";
      if (id.endsWith("townOrCity")) return "townOrCity";
      if (id.endsWith("pincode")) return "pincode";
      if (id.endsWith("locationType")) return "locationType";
      if (id.endsWith("websiteUrl")) return "websiteUrl";

      // 2. Communication Details (2.6)
      if (id.includes("communicationDetails.headOfInstitution"))
        return "headOfInstitution";
      if (id.includes("communicationDetails.headDesignation"))
        return "headDesignation";
      if (id.includes("communicationDetails.alternateMobileNumber"))
        return "instiAlternateMobile";
      if (id.includes("communicationDetails.alternateEmailId"))
        return "instiAlternateEmail";

      // 3. IQAC (2.7)
      if (id.includes("qualityAssuranceDetails.iqacDirectorName"))
        return "iqacDirectorName";
      if (id.includes("qualityAssuranceDetails.directorDesignation"))
        return "directorDesignation";
      if (id.includes("qualityAssuranceDetails.primaryMobileNumber"))
        return "primaryMobileNumber";
      if (id.includes("qualityAssuranceDetails.officialEmailId"))
        return "officialEmailId";
      if (id.includes("qualityAssuranceDetails.alternateMobileNumber"))
        return "iqacAlternateMobile";
      if (id.includes("qualityAssuranceDetails.alternateEmailId"))
        return "iqacAlternateEmail";

      // 4. Minority (2.12)
      if (id.endsWith("minorityInstitution")) return "minorityStatus"; // Fixed match
      if (id.endsWith("minorityCertificateDocument"))
        return "minorityStatusYes";

      // ... rest of your logic
      return id;
    };

    let baseKey = getRefKey(targetField.fieldId);
    let finalRefKey = baseKey;

    if (
      targetField.fieldIndex !== undefined &&
      targetField.fieldIndex !== null
    ) {
      finalRefKey = `${baseKey}-${targetField.fieldIndex}`;
    }

    // Logic to Open Hidden Sections
    let needsReRender = false;

    // A. Private Category
    if (
      baseKey === "privateCategory" &&
      formik.values.natureByManagement !== "Private"
    ) {
      formik.setFieldValue("natureByManagement", "Private");
      needsReRender = true;
    }

    // B. Minority Status File
    if (
      baseKey === "minorityStatusYes" &&
      formik.values.minorityStatus !== "yes"
    ) {
      formik.setFieldValue("minorityStatus", "yes");
      needsReRender = true;
    }

    // C. Accreditation Arrays
    const accFields = ["cycle", "grade", "cgpa", "declarationDate"];
    if (
      accFields.includes(baseKey) &&
      formik.values.previouslyAccredited !== "yes"
    ) {
      formik.setFieldValue("previouslyAccredited", "yes");
      if (!formik.values.previouslyAccreditedYes?.length) {
        formik.setFieldValue("previouslyAccreditedYes", [
          { cycle: "", grade: "", cgpa: "", declarationDate: null },
        ]);
      }
      needsReRender = true;
    }

    if (needsReRender) return;

    // Scroll & Highlight
    setTimeout(() => {
      const el = fieldRefs.current[finalRefKey];
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.style.transition = "background-color 0.5s ease-in-out";
        el.style.backgroundColor = "#E8EAFC";
        el.style.borderRadius = "12px";
        el.style.padding = "12px";
      }
    }, 200);
  }, [targetField, formik.values]);

  return (
    <Box>
      {loading && <NaaCLoader />}
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2} rowGap={3}>
          <Grid size={12}>
            <Typography variant="h6">
              2.1 {t("Name_of_the_University")} {requireSpan()}
              <HelpTooltip title="(This is the authorized name under which the institution is recognized and functioning)" />
            </Typography>
            <Box ref={(el) => (fieldRefs.current["name"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.name`}
                clarificationQuery={`generalInformation.institutionDetails.name`}
                fieldName="universityName"
                fieldLabel="Enter Name of the University"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  // required
                  fullWidth
                  placeholder="Enter Name of the University"
                  name="universityName"
                  value={values?.universityName}
                  size="medium"
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6">2.2 {t("Aishe_ID")}</Typography>
            <Box ref={(el) => (fieldRefs.current["aisheId"] = el)}>
              <TextField
                disabled={clarificationId}
                autoComplete="off"
                // required
                fullWidth
                value={values?.aisheId}
                size="small"
                sx={textField}
              />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }} mt={4.5}>
            <Box
              ref={(el) => (fieldRefs.current["aisheCertificateDocument"] = el)}
            >
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.aisheCertificateDocument`}
                clarificationQuery={`generalInformation.institutionDetails.aisheCertificateDocument`}
                fieldName="aisheCertificate"
                fieldLabel="Upload AISHE certificate"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <MuiFileUploadComponent
                  name={"aisheCertificate"}
                  value={values?.aisheCertificate}
                  onClear={() => {}}
                  onFileSelect={async (file, error) => {}}
                  onUpload={async (file) => {}}
                  acceptedFileTypes=".pdf"
                  maxFileSizeMB={values?.aisheCertificateFileSize}
                  fullWidth
                  placeholder={"Upload AISHE certificate"}
                  // required
                  mediaId={values?.aisheCertificateFileId || ""}
                  formik={formik}
                  disabled={clarificationId}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">2.3 {t("Address_Line_One")}</Typography>
            <Box ref={(el) => (fieldRefs.current["addressLine1"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.addressLine1`}
                clarificationQuery={`generalInformation.institutionDetails.addressLine1`}
                fieldName="addressLine1"
                fieldLabel="Address Line 1"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  // required
                  fullWidth
                  placeholder="Enter Address Line 1"
                  name="addressLine1"
                  value={values?.addressLine1}
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Address Line 2 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              {t("Address_Line_Two")}{" "}
              <span style={{ color: "grey" }}>({t("Optional")})</span>
            </Typography>
            <Box ref={(el) => (fieldRefs.current["addressLine2"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.addressLine2`}
                clarificationQuery={`generalInformation.institutionDetails.addressLine2`}
                fieldName="addressLine2"
                fieldLabel="Address Line 2"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  fullWidth
                  placeholder="Enter Address Line 2"
                  name="addressLine2"
                  value={values?.addressLine2}
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* State/UT */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">{t("State_UT")}</Typography>
            <Box ref={(el) => (fieldRefs.current["state"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.state.stateName`}
                clarificationQuery={`generalInformation.institutionDetails.state.stateName`}
                fieldName="state"
                fieldLabel="State/UT"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  // required
                  fullWidth
                  label={`${!values?.state ? "Select" : ""}`}
                  name="state"
                  value={values?.state}
                  options={[{ label: values?.state, value: values?.state }]}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* District */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">{t("District")}</Typography>
            <Box ref={(el) => (fieldRefs.current["district"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.district.districtName`}
                clarificationQuery={`generalInformation.institutionDetails.district.districtName`}
                fieldName="district"
                fieldLabel="District"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  // required
                  fullWidth
                  label={`${!values?.district ? "Select" : ""}`}
                  name="district"
                  value={values?.district}
                  options={[
                    { label: values?.district, value: values?.district },
                  ]}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Town/City */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">{t("Town_City")}</Typography>
            <Box ref={(el) => (fieldRefs.current["townOrCity"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.townOrCity`}
                clarificationQuery={`generalInformation.institutionDetails.townOrCity`}
                fieldName="city"
                fieldLabel="Enter Town/City Name"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  // required
                  fullWidth
                  name="city"
                  value={values?.city}
                  placeholder="Enter Town/City Name"
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Pincode */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">{t("Pincode")}</Typography>
            <Box ref={(el) => (fieldRefs.current["pincode"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.pincode`}
                clarificationQuery={`generalInformation.institutionDetails.pincode`}
                fieldName="pincode"
                fieldLabel="Enter Pincode"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  fullWidth
                  name="pincode"
                  value={values.pincode}
                  placeholder="Enter Pincode"
                  sx={textField}
                  slotProps={{
                    input: {
                      maxLength: 6,
                      inputMode: "numeric",
                      pattern: "[0-9]*",
                    },
                  }}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["locationType"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.locationType`}
                clarificationQuery={`generalInformation.institutionDetails.locationType`}
                fieldName="location"
                fieldLabel="Enter location"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <FormControl>
                  <Typography variant="h6">
                    2.4 {t("Location")} ({t("Type")}) {requireSpan()}
                  </Typography>
                  <RadioGroup
                    disabled={clarificationId}
                    row
                    name="location"
                    value={values?.location}
                    sx={{ mt: 1, color: "grey" }}
                  >
                    {["Urban", "Semi-Urban", "Rural", "Tribal/Hilly"].map(
                      (loc) => (
                        <FormControlLabel
                          disabled={clarificationId}
                          key={loc}
                          value={loc}
                          control={<Radio sx={{ color: "grey" }} />}
                          label={t(loc)}
                        />
                      )
                    )}
                  </RadioGroup>
                </FormControl>
              </ClarifiableField>
            </Box>
          </Grid>
          {/* Website URL */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6">
              2.5 {t("Website_Url")} {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["websiteUrl"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.institutionDetails.websiteUrl`}
                clarificationQuery={`generalInformation.institutionDetails.websiteUrl`}
                fieldName="website"
                fieldLabel="e.g https://example.com | http://example.com | www.example.com |example.com"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <TextField
                  disabled={clarificationId}
                  autoComplete="off"
                  fullWidth
                  placeholder="e.g https://example.com | http://example.com | www.example.com |example.com"
                  name="website"
                  value={values?.website}
                  sx={textField}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          {/* Communication Details */}
          <Grid size={12}>
            <Box border={1} p={2} borderRadius={2}>
              <Grid container spacing={2} rowGap={4}>
                <Grid size={12}>
                  <Typography variant="h6">
                    2.6 {t("Communication_Details")}
                  </Typography>
                </Grid>
                {/* Head Name */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    {t("Name_of_the_Head_of_the_Institution")}
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["headOfInstitution"] = el)}
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.communicationDetails.headOfInstitution`}
                      clarificationQuery={`generalInformation.communicationDetails.headOfInstitution`}
                      fieldName="instiHeadName"
                      fieldLabel="Institution Head Name"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        name="instiHeadName"
                        value={formik.values?.instiHeadName}
                        placeholder="Institution Head Name"
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* Designation */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    {t("Designation")}
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["headDesignation"] = el)}
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.communicationDetails.headDesignation`}
                      clarificationQuery={`generalInformation.communicationDetails.headDesignation
`}
                      fieldName="instiDesignation"
                      fieldLabel="Enter the Designation"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        name="instiDesignation"
                        value={formik.values?.instiDesignation}
                        placeholder="Enter the Designation"
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* Registered Mobile Number (with +91 and divider) */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    {t("Registered_Mobile_Number")}
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["instiRegisteredMobile"] = el)
                    }
                  >
                    <TextField
                      disabled={clarificationId}
                      fullWidth
                      name="instiRegisteredMobile"
                      autoComplete="off"
                      value={formik.values?.instiRegisteredMobile}
                      sx={textField}
                      slotProps={{
                        maxLength: 10,
                        input: {
                          inputMode: "numeric",
                          startAdornment: (
                            <InputAdornment position="start">
                              <span
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  fontWeight: 500,
                                }}
                              >
                                +91
                                <Divider
                                  orientation="vertical"
                                  flexItem
                                  sx={{
                                    mx: 1,
                                    height: 28,
                                    bgcolor: theme.palette.divider,
                                  }}
                                />
                              </span>
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  </Box>
                </Grid>

                {/* Alternate Mobile Number (with +91 and divider) */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    {t("Alternate_Number")} ({t("Optional")})
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["alternateMobileNumber"] = el)
                    }
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.communicationDetails.alternateMobileNumber`}
                      clarificationQuery={`generalInformation.communicationDetails.alternateMobileNumber`}
                      fieldName="instiAlternateMobile"
                      fieldLabel="Alternate Number (Optional)"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        fullWidth
                        name="instiAlternateMobile"
                        autoComplete="off"
                        value={formik.values?.instiAlternateMobile}
                        onChange={(e) => {
                          const onlyNums = e.target.value.replace(/\D/g, ""); // remove non-digits
                          if (onlyNums.length <= 10) {
                            formik.setFieldValue(
                              "instiAlternateMobile",
                              onlyNums
                            );
                          }
                        }}
                        placeholder="Enter alternate mobile Number"
                        sx={textField}
                        slotProps={{
                          maxLength: 10,
                          input: {
                            inputMode: "numeric",
                            pattern: "[0-9]*",
                            startAdornment: (
                              <InputAdornment position="start">
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    fontWeight: 500,
                                  }}
                                >
                                  +91
                                  <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                      mx: 1,
                                      height: 28,
                                      bgcolor: theme.palette.divider,
                                    }}
                                  />
                                </span>
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* Registered Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    {t("Registered_Official_mail")}
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["instiRegisteredEmail"] = el)
                    }
                  >
                    <TextField
                      disabled={clarificationId}
                      fullWidth
                      name="instiRegisteredEmail"
                      autoComplete="off"
                      value={formik.values?.instiRegisteredEmail}
                      sx={textField}
                    />
                  </Box>
                </Grid>

                {/* Alternate Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    {t("Alternate_mail")} ({t("Optional")})
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["alternateEmailId"] = el)}
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.communicationDetails.alternateEmailId`}
                      clarificationQuery={`generalInformation.communicationDetails.alternateEmailId`}
                      fieldName="instiAlternateEmail"
                      fieldLabel=" Alternate e-mail (Optional)"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        fullWidth
                        name="instiAlternateEmail"
                        autoComplete="off"
                        value={formik.values?.instiAlternateEmail}
                        placeholder="Enter alternate Email-id"
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* 1. IAQC */}
          <Grid size={12}>
            <Box border={1} p={2} borderRadius={2}>
              <Grid container spacing={2} rowGap={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    2.7 {t("Name_of_the_IQAC_Director")} {requireSpan()}
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["iqacDirectorName"] = el)}
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.qualityAssuranceDetails.iqacDirectorName`}
                      clarificationQuery={`generalInformation.qualityAssuranceDetails.iqacDirectorName`}
                      fieldName="iqacName"
                      fieldLabel="Name of the IQAC Director"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Name of the IQAC Director"
                        name="iqacName"
                        value={formik.values?.iqacName}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 2. Designation */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    {t("Designation")} {requireSpan()}
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["directorDesignation"] = el)
                    }
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.qualityAssuranceDetails.directorDesignation`}
                      clarificationQuery={`generalInformation.qualityAssuranceDetails.directorDesignation`}
                      fieldName="iqacDesignation"
                      fieldLabel="Enter Designation"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Enter Designation"
                        name="iqacDesignation"
                        value={formik.values?.iqacDesignation}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 3. Mobile Number */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    {t("Mobile_Number")} {requireSpan()}
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["primaryMobileNumber"] = el)
                    }
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.qualityAssuranceDetails.primaryMobileNumber`}
                      clarificationQuery={`generalInformation.qualityAssuranceDetails.primaryMobileNumber`}
                      fieldName="iqacMobile"
                      fieldLabel=" Mobile Number"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        name="iqacMobile"
                        value={formik.values?.iqacMobile}
                        placeholder="Enter your Mobile number"
                        slotProps={{
                          maxLength: 10,
                          input: {
                            inputMode: "numeric",
                            pattern: "[0-9]*",
                            startAdornment: (
                              <InputAdornment position="start">
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    fontWeight: 500,
                                  }}
                                >
                                  +91
                                  <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                      mx: 1,
                                      height: 28,
                                      bgcolor: theme.palette.divider,
                                    }}
                                  />
                                </span>
                              </InputAdornment>
                            ),
                          },
                        }}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 4. Alternate Mobile */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    {t("Alternate_Number")}
                  </Typography>
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["iqacAlternateMobile"] = el)
                    }
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.qualityAssuranceDetails.alternateMobileNumber`}
                      clarificationQuery={`generalInformation.qualityAssuranceDetails.alternateMobileNumber`}
                      fieldName="iqacAlternateMobile"
                      fieldLabel="Alternate Number"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Enter your mobile number"
                        name="iqacAlternateMobile"
                        value={formik.values?.iqacAlternateMobile}
                        slotProps={{
                          maxLength: 10,
                          input: {
                            inputMode: "numeric",
                            pattern: "[0-9]*",
                            startAdornment: (
                              <InputAdornment position="start">
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    fontWeight: 500,
                                  }}
                                >
                                  +91
                                  <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                      mx: 1,
                                      height: 28,
                                      bgcolor: theme.palette.divider,
                                    }}
                                  />
                                </span>
                              </InputAdornment>
                            ),
                          },
                        }}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 5. Official Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    {t("Official_mail")} {requireSpan()}
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["officialEmailId"] = el)}
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.qualityAssuranceDetails.officialEmailId`}
                      clarificationQuery={`generalInformation.qualityAssuranceDetails.officialEmailId`}
                      fieldName="iqacEmail"
                      fieldLabel="Official e-mail"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Enter Email-id"
                        name="iqacEmail"
                        value={formik.values?.iqacEmail}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>

                {/* 6. Alternate Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    {t("Alternate_mail")}
                  </Typography>
                  <Box
                    ref={(el) => (fieldRefs.current["iqacAlternateEmail"] = el)}
                  >
                    <ClarifiableField
                      dataQuery={`generalInformation.qualityAssuranceDetails.alternateEmailId`}
                      clarificationQuery={`generalInformation.qualityAssuranceDetails.alternateEmailId`}
                      fieldName="iqacAlternateEmail"
                      fieldLabel=" Alternate e-mail"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        fullWidth
                        placeholder="Enter Email-id"
                        name="iqacAlternateEmail"
                        value={formik.values?.iqacAlternateEmail}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              2.8{t("Nature_of_the_University_Established_as_per_Act")}{" "}
              {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["natureByAct"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.classification.natureByAct.establishName`}
                clarificationQuery={`generalInformation.classification.natureByAct.establishName`}
                fieldName="natureOfUniversityAct"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  label={t("select")}
                  name={"natureOfUniversityAct"}
                  value={values["natureOfUniversityAct"]}
                  options={[
                    {
                      label: values["natureOfUniversityAct"],
                      value: values["natureOfUniversityAct"],
                    },
                  ]}
                  sx={styeleTextDropdwon}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        borderRadius: "10px",
                        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                        mt: 1,
                        px: 14,
                        py: 5,
                      },
                    },
                    MenuListProps: {
                      disablePadding: true,
                    },
                  }}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              2.9 {t("Special_Status")} ({t("If_any")}){" "}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["specialStatus"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.classification.specialStatus.statusName`}
                clarificationQuery={`generalInformation.classification.specialStatus.statusName`}
                fieldName="specialStatus"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  label={t("select")}
                  name={"specialStatus"}
                  value={values["specialStatus"]}
                  options={[
                    {
                      label: values["specialStatus"],
                      value: values["specialStatus"],
                    },
                  ]}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.10 {t("Nature_of_the_University")} ({t("By_Management")}){" "}
              {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["natureByManagement"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.classification.natureByManagement.managementName`}
                clarificationQuery={`generalInformation.classification.natureByManagement.managementName`}
                fieldName="natureByManagement"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  // required
                  label={t("select")}
                  name={"natureByManagement"}
                  value={values["natureByManagement"]}
                  options={[
                    {
                      label: values["natureByManagement"],
                      value: values["natureByManagement"],
                    },
                  ]}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* 2.11 Gender Specific (PARENT) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.11 {t("Specify_the_University_by_Gender")} {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["genderClassification"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.classification.genderClassification.genderName`}
                clarificationQuery={`generalInformation.classification.genderClassification.genderName`}
                fieldName="genderSpecific"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
                // LOCK PARENT: Disable if any Child (Student Counts) has clarification
                isClarificationDisabled={
                  clarificationLocks.genderStats.lockParent
                }
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  // required
                  label={t("select")}
                  name={"genderSpecific"}
                  value={values["genderSpecific"]}
                  options={[
                    {
                      label: values["genderSpecific"],
                      value: values["genderSpecific"],
                    },
                  ]}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Minority Status */}
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["minorityStatus"] = el)}>
              <FormControl>
                <Typography variant="h6">
                  2.12 {t("Minority_Status_of_the_University")} {requireSpan()}
                </Typography>
                <ClarifiableField
                  dataQuery={`generalInformation.minorityStatus.minorityInstitution`}
                  clarificationQuery={`generalInformation.minorityStatus.minorityInstitution`}
                  fieldName="minorityStatus"
                  fieldLabel=" Minority Status of the University"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                  isClarificationDisabled={
                    clarificationLocks.minorityStatus.lockParent
                  }
                >
                  <RadioGroup
                    disabled={clarificationId}
                    row
                    name="minorityStatus"
                    value={values?.minorityStatus}
                    sx={{ mt: 2, color: "grey" }}
                  >
                    <FormControlLabel
                      disabled={clarificationId}
                      value="yes"
                      control={<Radio sx={{ color: "grey" }} />}
                      label={t("Yes")}
                    />
                    <FormControlLabel
                      disabled={clarificationId}
                      value="no"
                      control={<Radio sx={{ color: "grey" }} />}
                      label={t("No")}
                    />
                  </RadioGroup>
                </ClarifiableField>
              </FormControl>
            </Box>
          </Grid>
          {values?.minorityStatus === "yes" && (
            <Grid size={12}>
              <Box
                ref={(el) =>
                  (fieldRefs.current["minorityCertificateDocument"] = el)
                }
              >
                <ClarifiableField
                  dataQuery={`generalInformation.minorityStatus.minorityCertificateDocument`}
                  clarificationQuery={`generalInformation.minorityStatus.minorityCertificateDocument`}
                  fieldName="minorityStatusYes"
                  fieldLabel="Upload file"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                  isClarificationDisabled={
                    clarificationLocks.minorityStatus.lockChild
                  }
                >
                  <MuiFileUploadComponent
                    name={"minorityStatusYes"}
                    value={values?.minorityStatusYes}
                    onClear={() => {}}
                    onFileSelect={async (file, error) => {}}
                    onUpload={async (file) => {}}
                    acceptedFileTypes=".pdf"
                    maxFileSizeMB={values?.minorityStatusFileSize}
                    fullWidth
                    placeholder="Upload file"
                    mediaId={values.minorityStatusYesFileId || ""}
                    formik={formik}
                    disabled={clarificationId}
                  />
                </ClarifiableField>
              </Box>
            </Grid>
          )}

          {/* Type of University */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box ref={(el) => (fieldRefs.current["type"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.classification.type`}
                clarificationQuery={`generalInformation.classification.type`}
                fieldName="typeOfUniversity"
                fieldLabel="Type of University"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <FormControl required>
                  <Typography variant="h6">
                    2.13 {t("Type_of_University")} {requireSpan()}
                  </Typography>
                  <RadioGroup
                    disabled={clarificationId}
                    row
                    name="typeOfUniversity"
                    value={values?.typeOfUniversity}
                    sx={{ mt: 2, color: "grey" }}
                  >
                    <FormControlLabel
                      disabled={clarificationId}
                      value="Affiliating"
                      control={<Radio sx={{ color: "grey" }} />}
                      label={t("Affiliating")}
                    />
                    <FormControlLabel
                      disabled={clarificationId}
                      value="Unitary"
                      control={<Radio sx={{ color: "grey" }} />}
                      label={t("Unitary")}
                    />
                  </RadioGroup>
                </FormControl>
              </ClarifiableField>
            </Box>
          </Grid>

          {/* Specify Specific Type (Discipline) */}

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.14 {t("Specify_Specific_Type")} ({t("Discipline")}){" "}
              {requireSpan()}
              <HelpTooltip title="If the university is offering 50% and above of the programmes in a specific discipline, then it may opt for the specific discipline manual.# All other universities shall apply under general university manual" />
            </Typography>
            <Box ref={(el) => (fieldRefs.current["discipline"] = el)}>
              <ClarifiableField
                dataQuery={`generalInformation.classification.discipline.disciplineName`}
                clarificationQuery={`generalInformation.classification.disciplinedisciplineName`}
                fieldName="specificType"
                fieldLabel="Select"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  // required
                  label={t("select")}
                  name="specificType"
                  value={values?.specificType}
                  options={[
                    {
                      label: values?.specificType,
                      value: values?.specificType,
                    },
                  ]}
                  sx={styeleTextDropdwon}
                />
              </ClarifiableField>
            </Box>
          </Grid>

          {/* 2.15 Student counts (CHILD) */}
          <Grid size={12}>
            <Typography variant="h6" gutterBottom>
              2.15 {t("Number_of_students_on_roll_by_gender")} {requireSpan()}
            </Typography>

            <Box display="flex" gap={2} flexWrap="wrap">
              {[
                {
                  label: "Male",
                  name: "maleStudents",
                  placeholder: "Enter the male count",
                  fieldId: "male",
                },
                {
                  label: "Female",
                  name: "femaleStudents",
                  placeholder: "Enter the Female count",
                  fieldId: "female",
                },
                {
                  label: "Transgender",
                  name: "transgenderStudents",
                  placeholder: "Enter the Transgender count",
                  fieldId: "transgender",
                },
                {
                  label: "Total",
                  name: "totalStudents",
                  disabled: true,
                  fieldId: "total",
                },
              ].map(({ label, name, disabled, placeholder, fieldId }) => (
                <Grid
                  size={{ xs: 6, sm: 3, md: 3 }}
                  key={name}
                  display="flex"
                  flexDirection="column"
                >
                  <Typography variant="body1" fontWeight={500} mb={0.5}>
                    {t(label)}
                  </Typography>
                  <Box ref={(el) => (fieldRefs.current[fieldId] = el)}>
                    <ClarifiableField
                      dataQuery={`generalInformation.studentEnrollment.male`}
                      clarificationQuery={`generalInformation.studentEnrollment.male`}
                      fieldName={name}
                      fieldLabel={placeholder}
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                      // LOCK CHILD: Disable if Parent (Gender Dropdown) has clarification
                      isClarificationDisabled={
                        clarificationLocks.genderStats.lockChild
                      }
                    >
                      <TextField
                        disabled={clarificationId}
                        autoComplete="off"
                        // required
                        type="number"
                        fullWidth
                        name={name}
                        placeholder={placeholder}
                        value={values[name] || 0}
                        sx={textField}
                      />
                    </ClarifiableField>
                  </Box>
                </Grid>
              ))}
            </Box>
          </Grid>

          {/* Previously Accredited */}
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["previouslyAccredited"] = el)}>
              <FormControl>
                <Typography variant="h6">
                  2.16 {t("Are_you_previously_accredited_or_not")} &nbsp;
                  <HelpTooltip title="NAAC Accreditation Status" />
                </Typography>

                <RadioGroup
                  disabled={clarificationId}
                  row
                  name="previouslyAccredited"
                  value={values?.previouslyAccredited}
                  sx={{ mt: 2, color: "grey" }}
                >
                  <FormControlLabel
                    disabled={clarificationId}
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Yes")}
                  />
                  <FormControlLabel
                    disabled={clarificationId}
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("No")}
                    // disabled={isPreviouslyAccreditedToggle}
                  />
                </RadioGroup>
              </FormControl>
              {/* </ClarifiableField> */}
            </Box>

            {formik.values?.previouslyAccredited === "yes" && (
              <Box>
                {formik.values?.previouslyAccreditedYes.map((item, index) => (
                  <Box key={index}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`cycle-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`generalInformation.studentEnrollment.female`}
                            clarificationQuery={`generalInformation.studentEnrollment.female`}
                            fieldName={`previouslyAccreditedYes[${index}].cycle`}
                            fieldLabel="Enter Cycle details"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <TextField
                              disabled={clarificationId}
                              autoComplete="off"
                              // required
                              placeholder="Enter Cycle details"
                              fullWidth
                              name={`previouslyAccreditedYes[${index}].cycle`}
                              value={item.cycle}
                              sx={textField}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`grade-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`generalInformation.studentEnrollment.transgender`}
                            clarificationQuery={`generalInformation.studentEnrollment.transgender`}
                            fieldName={`previouslyAccreditedYes[${index}].grade`}
                            fieldLabel="Select Grade"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <SelectDropdown
                              disabled={clarificationId}
                              fullWidth
                              label="Select Grade"
                              name={`previouslyAccreditedYes[${index}].grade`}
                              value={
                                formik.values.previouslyAccreditedYes?.[index]
                                  ?.grade || ""
                              }
                              options={[
                                { label: "A++", value: "1" },
                                { label: "A+", value: "2" },
                                { label: "A", value: "3" },
                                { label: "B++", value: "4" },
                                { label: "B+", value: "5" },
                                { label: "B", value: "6" },
                                { label: "C", value: "7" },
                                { label: "D", value: "8" },
                              ]}
                              sx={styeleTextDropdwon}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`cgpa-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`generalInformation.previousAccreditation.accreditationRecords.${index}.cgpa`}
                            clarificationQuery={`generalInformation.previousAccreditation.accreditationRecords.${index}.cgpa`}
                            fieldName={`previouslyAccreditedYes[${index}].cgpa`}
                            fieldLabel="Enter CGPA"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <TextField
                              disabled={clarificationId}
                              autoComplete="off"
                              placeholder="Enter CGPA"
                              fullWidth
                              name={`previouslyAccreditedYes[${index}].cgpa`}
                              value={item.cgpa}
                              sx={textField}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 3 }} mt={2}>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`declarationDate-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`generalInformation.previousAccreditation.accreditationRecords.${index}.declarationDate`}
                            clarificationQuery={`generalInformation.previousAccreditation.accreditationRecords.${index}.declarationDate`}
                            fieldName={`previouslyAccreditedYes[${index}].declarationDate`}
                            fieldLabel="Date of Declaration"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <DatePicker
                              label="Date of Declaration"
                              name={`previouslyAccreditedYes[${index}].declarationDate`}
                              value={
                                item.declarationDate
                                  ? dayjs(item.declarationDate)
                                  : null
                              }
                              slotProps={{
                                textField: {
                                  require: true,
                                  size: "small",
                                },
                              }}
                              disabled={clarificationId}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                ))}
              </Box>
            )}
          </Grid>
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
