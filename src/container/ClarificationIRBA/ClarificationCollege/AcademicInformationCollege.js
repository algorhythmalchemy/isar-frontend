import { useTheme } from "@emotion/react";
import Box from "@mui/material/Box";
import React, { useEffect, useState, useRef, useMemo } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import HelpTooltip from "../HelpToolTip";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SelectDropdown from "@/components/SelectDropdown";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import { styeleTextDropdwon, textField } from "../../../styles/TextFieldStyle";
import { clarificationStep3College } from "@/lib/axiosApiServices";
import { useSelector } from "react-redux";
import { useFormik } from "formik";
import { handleAcademicInfo } from "../formikHelpers";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";
import ClarifiableField from "@/components/Clarification/ClarifiableField";
import {
  buildClarificationData,
  useClarificationMapperForAcadamicClg,
} from "@/components/Clarification/clarificationMapperForAcadamicCollege";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import { deepMerge } from "@/components/Clarification/clarificationConstants";
import NaaCLoader from "@/components/NaaCLoader";
import { useTranslation } from "react-i18next";

export default function AcademicInformationCollege({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const { clarificationId } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );
  const theme = useTheme();
  const { t } = useTranslation();
  const { notify } = useNotifier();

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

  useEffect(() => {
    if (onUnsavedChanges) {
      onUnsavedChanges(payload !== null);
    }
  }, [payload, onUnsavedChanges]);

  const clarificationFieldPathMap = {
    // 3.1 Type of College
    typeOfCollege: "collegeAffiliationDetails.collegeType",
    typeOfCollegeFile:
      "collegeAffiliationDetails.universityAffiliationDocument",

    // 3.2 SRA Compliance
    isOffersRecognizedPrograms: "sraCompliance.isOffersRecognizedPrograms",
    "sraRecognitions.sraRecognition":
      "sraCompliance.recognizedPrograms[INDEX_1].selectedSra",
    "sraRecognitions.isSRAFile":
      "sraCompliance.recognizedPrograms[INDEX_1].recognitionDocument",

    // 3.3 Affiliating Universities
    "affiliations.state": "affiliatingUniversities[INDEX_1].state",
    "affiliations.university":
      "affiliatingUniversities[INDEX_1].universityName",
    "affiliations.file":
      "affiliatingUniversities[INDEX_1].affiliationLetterDocument",

    // 3.4 Specific Type of College
    specTypeOfCollege: "collegeAffiliationDetails.collegeDiscipline",

    // 3.5 UGC Recognition
    section2f: "ugcRecognitionDetails.section2f.recognitionStatus",
    section2fFile: "ugcRecognitionDetails.section2f.recognitionDocument",
    section2fDate: "ugcRecognitionDetails.section2f.dateOfRecognition",
    section12B: "ugcRecognitionDetails.section12b.recognitionStatus",
    section12BFile: "ugcRecognitionDetails.section12b.recognitionDocument",
    section12BDate: "ugcRecognitionDetails.section12b.dateOfRecognition",

    // --- PROGRAMME DETAILS ---
    "programmes.level":
      "academicProgramDetails.totalProgramsByLevel[INDEX_1].level",
    "programmes.numberOfProgrammes":
      "academicProgramDetails.totalProgramsByLevel[INDEX_1].numberOfPrograms",

    // 3.6b Programme Disciplines
    "programmes.disciplines.degree":
      "academicProgramDetails.programDisciplinesByLevel.{{levelId}}.[INDEX_2].degreeName",
    "programmes.disciplines.department":
      "academicProgramDetails.programDisciplinesByLevel.{{levelId}}.[INDEX_2].departmentName",
    "programmes.disciplines.specialization":
      "academicProgramDetails.programDisciplinesByLevel.{{levelId}}.[INDEX_2].specializationName",
    "programmes.disciplines.sRARecognition":
      "academicProgramDetails.programDisciplinesByLevel.{{levelId}}.[INDEX_2].sraRecognitionStatus",
    "programmes.disciplines.universityAffiliated":
      "academicProgramDetails.programDisciplinesByLevel.{{levelId}}.[INDEX_2].universityAffiliated",
    "programmes.disciplines.statusOfAffilation":
      "academicProgramDetails.programDisciplinesByLevel.{{levelId}}.[INDEX_2].affiliationStatus",
  };

  const closeClarificationDialog = () =>
    setClarificationDialog((prev) => ({ ...prev, open: false }));

  const getClarificationPayload = useClarificationMapperForAcadamicClg(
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

      await formik.setFieldValue("clarificationData", removedClarificationData);
      const savePayload = getClarificationPayload(
        removedClarificationData,
        formik.values
      );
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

    await formik.setFieldValue("clarificationData", newClarificationData);
    const savePayload = getClarificationPayload(
      newClarificationData,
      formik.values
    );
    setPayload(savePayload);
    closeClarificationDialog();
  };

  const handleSubmit = async () => {
    setLoading(true);
    const merged = deepMerge(clarificationData, payload);

    try {
      const res = await clarificationStep3College(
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
      typeOfCollege: true,
      typeOfCollegeFile: null,
      typeOfCollegeFileSize: 2,
      typeOfCollegeFileId: null,
      typeOfCollegeFileUrl: null,
      typeOfCollegeFileType: ".pdf",

      isSRA: true,
      sraRecognitions: [
        {
          sraRecognition: "",
          isSRAFile: "",
          isSRAFileId: null,
          isSRAFileUrl: null,
        },
      ],
      isSRAFileSize: 2,
      isSRAFileType: ".pdf",
      affiliations: "",
      affiliationsFileId: null,
      affiliations: [
        {
          state: "",
          university: "",
          file: null,
        },
      ],

      specTypeOfCollege: "",

      uploadUGCFileSize: 2,
      uploadUGCFileId: null,
      uploadUGCFileUrl: null,
      uploadUGCFileType: ".pdf",

      section2f: "",
      section2fFile: "",
      section2fFileSize: 2,
      section2fFileId: null,
      section2fFileUrl: null,
      section2fDate: null,
      section2fFileType: ".pdf",

      section12B: "",
      section12BFile: "",
      section12BFileSize: 2,
      section12BFileId: null,
      section12BFileUrl: null,
      section12BDate: null,
      section12BFileType: ".pdf",

      programmelevel: null,
      programmes: [
        {
          level: "",
          levelName: "",
          numberOfProgrammes: "",
          disciplines: [],
        },
      ],
      degree: "",
      specialization: "",
      department: "",
      universityAffiliated: "",
      SRARecognition: "",
      StatusOfAffilation: "",
    },
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: (values) => {},
  });
  const { values } = formik;
  const requireSpan = () => {
    return <span style={{ color: `${theme.palette?.error.main}` }}>*</span>;
  };

  const ugcSections = [
    {
      label: "Section_2(f)_of_the_UGC_Act",
      name: "section2f",
      fileRefId: "recognitionDocument_0",
      dateRefId: "dateOfRecognition_0",
      showFileAndDate: true,
      statusFieldId: "recognitionStatus",
    },
    {
      label: "Section_12B_of_the_UGC_Act",
      name: "section12B",
      fileRefId: "recognitionDocument_1",
      dateRefId: "dateOfRecognition_1",
      showFileAndDate: true,
      statusFieldId: "recognitionStatus",
    },
  ];

  const handlePreData = async (data) => {
    await handleAcademicInfo(formik, data);
  };

  useEffect(() => {
    const data = previewData?.academicInformationForClg || null;
    if (data) {
      handlePreData(data);
    }
  }, [previewData]);

  useEffect(() => {
    if (clarificationData) {
      const newClarificationData = buildClarificationData(
        clarificationData,
        formik.values.programmes
      );
      formik.setFieldValue(`clarificationData`, newClarificationData);
    }
  }, [clarificationData, formik.values.programmes]);

  // =============== START CLARIFICATION LOCK LOGIC ===============
  const clarificationLocks = useMemo(() => {
    const cData = formik.values.clarificationData || {};

    // Helper to check if clarification is active
    const isLocked = (key) => cData[key]?.isClarificationRequired === true;

    // --- 3.2 SRA Compliance ---
    const is32ParentActive = isLocked("isOffersRecognizedPrograms");
    const is32ChildActive = values.sraRecognitions?.some(
      (item, idx) =>
        isLocked(`sraRecognitions[${idx}].sraRecognition`) ||
        isLocked(`sraRecognitions[${idx}].isSRAFile`)
    );

    // --- 3.5 UGC Recognition Details ---
    const getUgcLocks = (sectionName) => {
      const parentActive = isLocked(sectionName);
      const childActive =
        isLocked(`${sectionName}File`) || isLocked(`${sectionName}Date`);
      return {
        lockParent: childActive,
        lockChild: parentActive,
      };
    };

    // --- 3.6 Programme Details Logic ---
    const section3_6 = (values.programmes || []).map((prog, pIndex) => {
      const parentKey = `programmes[${pIndex}].numberOfProgrammes`;
      const isParentLocked = isLocked(parentKey);

      const isAnyChildLocked = prog.disciplines?.some((disc, dIndex) => {
        const prefix = `programmes[${pIndex}].disciplines[${dIndex}]`;
        return (
          isLocked(`${prefix}.degree`) ||
          isLocked(`${prefix}.specialization`) ||
          isLocked(`${prefix}.department`) ||
          isLocked(`${prefix}.universityAffiliated`) ||
          isLocked(`${prefix}.sRARecognition`) ||
          isLocked(`${prefix}.statusOfAffilation`)
        );
      });

      return {
        lockParent: isAnyChildLocked,
        lockChildren: isParentLocked,
      };
    });

    return {
      section3_2: {
        lockParent: is32ChildActive,
        lockChild: is32ParentActive,
      },
      section3_5: {
        section2f: getUgcLocks("section2f"),
        section12B: getUgcLocks("section12B"),
      },
      section3_6,
    };
  }, [formik.values.clarificationData, values]);
  // =============== END CLARIFICATION LOCK LOGIC ===============

  const fieldRefs = useRef({});
  useEffect(() => {
    // 1. Basic Validation
    if (
      !targetField ||
      targetField.sectionKey !== "academicInformation" ||
      !targetField.fieldId
    ) {
      return;
    }

    const fieldId = targetField.fieldId;
    const fieldIdLower = fieldId.toLowerCase();

    // 2. Map API ID -> JSX Ref Name
    const getRefKey = () => {
      // --- A. UGC SECTION 2(f) [Index 0] ---
      if (
        fieldId === "section2f" ||
        fieldId === "section2fFile" ||
        fieldId === "section2fDate" ||
        fieldIdLower.includes("section2f")
      ) {
        if (
          fieldIdLower.includes("recognitiondocument") ||
          fieldId.includes("File")
        )
          return "recognitionDocument_0";
        if (
          fieldIdLower.includes("dateofrecognition") ||
          fieldId.includes("Date")
        )
          return "dateOfRecognition_0";
        return "section2f";
      }

      // --- B. UGC SECTION 12(B) [Index 1] ---
      if (
        fieldId === "section12B" ||
        fieldId === "section12BFile" ||
        fieldId === "section12BDate" ||
        fieldIdLower.includes("section12b")
      ) {
        if (
          fieldIdLower.includes("recognitiondocument") ||
          fieldId.includes("File")
        )
          return "recognitionDocument_1";
        if (
          fieldIdLower.includes("dateofrecognition") ||
          fieldId.includes("Date")
        )
          return "dateOfRecognition_1";
        return "section12B";
      }

      // --- C. TYPE OF COLLEGE ---
      if (fieldIdLower.includes("collegetype")) return "collegeType";
      if (fieldIdLower.includes("universityaffiliationdocument"))
        return "universityAffiliationDocument";

      // --- D. SRA ---
      if (fieldIdLower.includes("isoffersrecognizedprograms"))
        return "selectedSra";
      if (fieldIdLower.includes("selectedsra")) return "selectedSra";

      // --- E. AFFILIATIONS ---
      if (fieldIdLower.includes("affiliatinguniversities")) {
        if (fieldIdLower.includes("state")) return "state";
        if (fieldIdLower.includes("universityname")) return "universityName";
        if (fieldIdLower.includes("affiliationletterdocument"))
          return "affiliationLetterDocument";
      }

      // --- F. SPECIFIC TYPE ---
      if (fieldIdLower.includes("collegediscipline"))
        return "collegeDiscipline";

      // --- G. PROGRAMMES ---
      if (fieldIdLower.includes("totalprograms")) {
        if (fieldIdLower.includes("level")) return "level";
        if (fieldIdLower.includes("numberofprograms"))
          return "numberOfPrograms";
      }
      if (fieldIdLower.includes("programdisciplines")) {
        if (fieldIdLower.includes("degreename")) return "degreeName";
        if (fieldIdLower.includes("specializationname"))
          return "specializationName";
        if (fieldIdLower.includes("departmentname")) return "departmentName";
        if (fieldIdLower.includes("universityaffiliated"))
          return "universityAffiliated";
        if (fieldIdLower.includes("sra")) return "sraRecognitionStatus";
        if (fieldIdLower.includes("affiliationstatus"))
          return "affiliationStatus";
      }

      // --- 3.6 Programme Details ---
      if (fieldIdLower.includes("totalprogramsbylevel")) {
        if (fieldIdLower.includes("level")) return "level";
        if (fieldIdLower.includes("numberofprograms"))
          return "numberOfPrograms";
      }
      if (fieldIdLower.includes("programdisciplinesbylevel")) {
        if (fieldIdLower.includes("degreename")) return "degreeName";
        if (fieldIdLower.includes("specializationname"))
          return "specializationName";
        if (fieldIdLower.includes("departmentname")) return "departmentName";
        if (fieldIdLower.includes("universityaffiliated"))
          return "universityAffiliated";
        if (fieldIdLower.includes("srarecognitionstatus"))
          return "sraRecognitionStatus";
        if (fieldIdLower.includes("affiliationstatus"))
          return "affiliationStatus";
      }

      return fieldId;
    };

    let baseKey = getRefKey();
    let finalRefKey = baseKey;

    // 3. Handle Indices & Defaults

    // CASE 1: Generic UGC Keys (Status, Doc, Date)
    if (
      baseKey === "recognitionStatus" ||
      baseKey === "recognitionDocument" ||
      baseKey === "dateOfRecognition"
    ) {
      // If index provided, map to correct section
      if (targetField.fieldIndex !== undefined) {
        if (baseKey === "recognitionStatus") {
          finalRefKey =
            targetField.fieldIndex === 1 ? "section12B" : "section2f";
        } else {
          // For Doc/Date, convert `dateOfRecognition` -> `dateOfRecognition_1`
          finalRefKey = `${baseKey}_${targetField.fieldIndex}`;
        }
      }
      // If NO Index provided, DEFAULT to Section 2(f) (Index 0)
      else {
        if (baseKey === "recognitionStatus") finalRefKey = "section2f";
        else finalRefKey = `${baseKey}_0`;
      }
    }
    // CASE 2: Programmes (Dash Index)
    else if (baseKey === "level" || baseKey === "numberOfPrograms") {
      if (targetField.fieldIndex !== undefined)
        finalRefKey = `${baseKey}-${targetField.fieldIndex}`;
    } else if (
      targetField.levelId !== undefined &&
      targetField.fieldIndex !== undefined
    ) {
      finalRefKey = `${baseKey}-${targetField.levelId}-${targetField.fieldIndex}`;
    }
    // CASE 3: SRA & Affiliations (Dash Index)
    else if (targetField.fieldIndex !== undefined) {
      if (
        baseKey === "selectedSra" &&
        fieldIdLower.includes("isoffersrecognizedprograms")
      ) {
        finalRefKey = "selectedSra";
      } else if (
        [
          "selectedSra",
          "state",
          "universityName",
          "affiliationLetterDocument",
        ].includes(baseKey)
      ) {
        finalRefKey = `${baseKey}-${targetField.fieldIndex}`;
      }
      // Catch-all for SRA recognition document if it wasn't caught by UGC logic
      else if (baseKey === "recognitionDocument") {
        // SRA uses dash, not underscore
        finalRefKey = `${baseKey}-${targetField.fieldIndex}`;
      }
    }

    // 4. Conditional Opening Logic
    let needsReRender = false;

    // SRA (Radio Check)
    if (
      (finalRefKey.startsWith("selectedSra-") ||
        finalRefKey.startsWith("recognitionDocument-")) &&
      values.isSRA !== "yes"
    ) {
      formik.setFieldValue("isSRA", "yes");
      needsReRender = true;
    }

    // UGC 2(f) (Radio Check)
    if (
      (finalRefKey === "recognitionDocument_0" ||
        finalRefKey === "dateOfRecognition_0") &&
      values.section2f !== "Yes"
    ) {
      formik.setFieldValue("section2f", "Yes");
      needsReRender = true;
    }

    // UGC 12(B) (Radio Check)
    if (
      (finalRefKey === "recognitionDocument_1" ||
        finalRefKey === "dateOfRecognition_1") &&
      values.section12B !== "Yes"
    ) {
      formik.setFieldValue("section12B", "Yes");
      needsReRender = true;
    }

    if (needsReRender) return;

    // 5. Scroll & Highlight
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

      <Container>
        <Grid container spacing={2}>
          {/* 3.1 Type of College */}
          <Grid size={12}>
            <Typography variant="h6">
              3.1 {t("Type_of_College")}
              {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["collegeType"] = el)}>
              <FormControl component="fieldset">
                <RadioGroup
                  sx={{ mt: 1, color: "grey" }}
                  row
                  name="typeOfCollege"
                  value={values.typeOfCollege}
                >
                  <FormControlLabel
                    disabled={clarificationId}
                    value="Affiliated College"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Affiliated_College")}
                  />
                  <FormControlLabel
                    disabled={clarificationId}
                    value="Autonomous College"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Autonomous_College")}
                  />
                  <FormControlLabel
                    disabled={clarificationId}
                    value="Stand-alone Institution"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Stand_alone_Institution")}
                  />
                </RadioGroup>
              </FormControl>
            </Box>
            <Box
              ref={(el) =>
                (fieldRefs.current["universityAffiliationDocument"] = el)
              }
            >
              <ClarifiableField
                dataQuery="academicInformation.collegeAffiliationDetails.universityAffiliationDocumentId"
                clarificationQuery="academicInformation.collegeAffiliationDetails.universityAffiliationDocumentId"
                fieldName="typeOfCollegeFile"
                fieldLabel="Upload University Affiliation Letter / AU degree equivalence Letter"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                {values.typeOfCollege && (
                  <Box
                    display={"flex"}
                    alignItems="center"
                    justifyContent={"flex-start"}
                    mt={5}
                  >
                    <MuiFileUploadComponent
                      disabled={clarificationId}
                      name={"typeOfCollegeFile"}
                      value={values?.typeOfCollegeFile}
                      onClear={() => {}}
                      acceptedFileTypes=".pdf"
                      onFileSelect={(file, error) => {}}
                      onUpload={async (file) => {}}
                      maxFileSizeMB={values.typeOfCollegeFile || 10}
                      fullWidth
                      title={"Choose a file"}
                      placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                      mediaId={values.typeOfCollegeFileId || ""}
                      formik={formik}
                    />
                  </Box>
                )}
              </ClarifiableField>
            </Box>
          </Grid>

          {/* 3.2 SRA COLLEGE */}
          <Grid size={12}>
            <Typography variant="h6">
              3.2{" "}
              {t(
                "Do_the_college_offer_any_programmes_recognized_by_Statutory_Regulatory_Authority_(SRA)"
              )}
              {requireSpan()}
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["selectedSra"] = el)}>
              <FormControl component="fieldset">
                <ClarifiableField
                  dataQuery="academicInformation.sraCompliance.isOffersRecognizedPrograms"
                  clarificationQuery="academicInformation.sraCompliance.isOffersRecognizedPrograms"
                  fieldName="isOffersRecognizedPrograms"
                  fieldLabel="Does the university offer any programmes recognized by any other Statutory Regulatory Authority (SRA)?"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                  isClarificationDisabled={
                    clarificationLocks.section3_2.lockParent
                  }
                >
                  <RadioGroup
                    sx={{ mt: 1, color: "grey" }}
                    row
                    name="isSRA"
                    value={values.isSRA}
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
                    />{" "}
                  </RadioGroup>
                </ClarifiableField>
              </FormControl>
            </Box>
          </Grid>
          <Grid size={12}>
            {values.isSRA === "yes" &&
              values?.sraRecognitions?.map((sra, index) => {
                return (
                  <React.Fragment key={index}>
                    <Box border={1} p={2} borderRadius={2} mt={2}>
                      <Grid container spacing={2} rowGap={4}>
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Typography variant="h6">
                            {t("SRA_Recognition")}
                            <HelpTooltip title="(Upload SRA's approval document/s for each programme)" />
                          </Typography>
                          <Box
                            ref={(el) =>
                              (fieldRefs.current[`selectedSra-${index}`] = el)
                            }
                          >
                            <ClarifiableField
                              dataQuery={`academicInformation.sraCompliance.recognizedPrograms.${index}.selectedSra.sraName`}
                              clarificationQuery={`academicInformation.sraCompliance.recognizedPrograms.${index}.selectedSra`}
                              fieldName={`sraRecognitions[${index}].sraRecognition`}
                              fieldLabel=" SRA Recognition"
                              values={values}
                              openClarificationDialog={openClarificationDialog}
                              isClarificationDisabled={
                                clarificationLocks.section3_2.lockChild
                              }
                            >
                              <SelectDropdown
                                disabled={clarificationId}
                                fullWidth
                                label={t("select")}
                                name={`sraRecognitions[${index}].sraRecognition`}
                                value={sra?.["sraRecognition"]}
                                options={[
                                  {
                                    label: sra?.["sraRecognition"],
                                    value: sra?.["sraRecognition"],
                                  },
                                ]}
                                sx={styeleTextDropdwon}
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      borderRadius: "10px",
                                      boxShadow:
                                        "0px 4px 20px rgba(0, 0, 0, 0.1)",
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
                          <Box
                            ref={(el) =>
                              (fieldRefs.current[
                                `recognitionDocument-${index}`
                              ] = el)
                            }
                          >
                            <ClarifiableField
                              dataQuery={`academicInformation.sraCompliance.recognizedPrograms.${index}.recognitionDocument`}
                              clarificationQuery={`academicInformation.sraCompliance.recognizedPrograms.${index}.recognitionDocument`}
                              fieldName={`sraRecognitions[${index}].isSRAFile`}
                              fieldLabel="SRA Recognition Document"
                              values={values}
                              openClarificationDialog={openClarificationDialog}
                              isClarificationDisabled={
                                clarificationLocks.section3_2.lockChild
                              }
                            >
                              <Box
                                display={"flex"}
                                alignItems="center"
                                justifyContent={"flex-start"}
                                mt={5}
                              >
                                <MuiFileUploadComponent
                                  disabled={clarificationId}
                                  name={`sraRecognitions[${index}].isSRAFile`}
                                  value={sra?.isSRAFile}
                                  onClear={() => {}}
                                  acceptedFileTypes={values?.isSRAFileType}
                                  onFileSelect={(file, error) => {}}
                                  onUpload={async (file) => {}}
                                  maxFileSizeMB={values.isSRAFileSize}
                                  fullWidth
                                  title={"Choose a file"}
                                  mediaId={
                                    values?.sraRecognitions?.[index]
                                      ?.isSRAFileId || ""
                                  }
                                  formik={formik}
                                />
                              </Box>
                            </ClarifiableField>
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                  </React.Fragment>
                );
              })}
          </Grid>

          {/* 3.3 Affiliations */}
          {values?.typeOfCollege !== "Stand-alone Institution" && (
            <Grid size={12}>
              <Box>
                <Typography variant="h6">
                  3.3{" "}
                  {t(
                    "Name_of_the_affiliating_University(ies)_and_the_state(s)_in_which_the_University(ies)_is_located"
                  )}{" "}
                  ({t("Not_applicable_to_Stand_alone_Institutions")})
                  {requireSpan()}
                </Typography>

                {Array.isArray(values.affiliations) &&
                  values.affiliations.map((item, index) => (
                    <Grid
                      key={index}
                      container
                      spacing={2}
                      alignItems="center"
                      sx={{ borderBottom: "2px dashed #ccc", py: 1 }}
                    >
                      <Grid
                        size={{
                          xs: 12,
                          sm: 6,
                          md: 4,
                        }}
                      >
                        <Typography variant="h6">{t("State")}</Typography>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`state-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`academicInformation.affiliatingUniversities.${index}.state.stateName`}
                            clarificationQuery={`academicInformation.affiliatingUniversities.${index}.state`}
                            fieldName={`affiliations[${index}].state`}
                            fieldLabel="State"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <SelectDropdown
                              disabled={clarificationId}
                              fullWidth
                              label={t("select")}
                              name={`affiliations[${index}].state`}
                              value={item?.state}
                              options={[
                                { label: item?.state, value: item?.state },
                              ]}
                              sx={textField}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography variant="h6">
                          {t("University_Name")}
                        </Typography>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`universityName-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`academicInformation.affiliatingUniversities.${index}.universityName.universityName`}
                            clarificationQuery={`academicInformation.affiliatingUniversities.${index}.universityName`}
                            fieldName={`affiliations[${index}].university`}
                            fieldLabel="University Name"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <SelectDropdown
                              disabled={clarificationId}
                              fullWidth
                              label={t("select")}
                              name={`affiliations[${index}].university`}
                              value={item.university}
                              options={[
                                {
                                  label: item.university,
                                  value: item.university,
                                },
                              ]}
                              sx={styeleTextDropdwon}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography variant="h6">
                          {t("Latest_Affiliation_letter_to_be_uploaded")}
                        </Typography>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[
                              `affiliationLetterDocument-${index}`
                            ] = el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`academicInformation.affiliatingUniversities.${index}.affiliationLetterDocument`}
                            clarificationQuery={`academicInformation.affiliatingUniversities.${index}.affiliationLetterDocument`}
                            fieldName={`affiliations[${index}].file`}
                            fieldLabel=" Latest Affiliation letter to be uploaded"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <MuiFileUploadComponent
                              disabled={clarificationId}
                              name={`affiliations[${index}].file`}
                              value={item.file}
                              onClear={() => {}}
                              acceptedFileTypes=".pdf"
                              onFileSelect={(file, error) => {}}
                              onUpload={async (file) => {}}
                              fullWidth
                              title="Choose File"
                              mediaId={
                                values?.affiliations?.[index]?.fileId || ""
                              }
                              formik={formik}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>
                    </Grid>
                  ))}
              </Box>
            </Grid>
          )}

          {/* 3.4 Specific Type */}
          <Grid size={6}>
            <Typography variant="h6">
              3.4 {t("Specific_Type_of_College")}({t("Discipline")})
              {requireSpan()}
              <HelpTooltip title={"Somthing need to Add here"} />
            </Typography>
            <Box ref={(el) => (fieldRefs.current["collegeDiscipline"] = el)}>
              <ClarifiableField
                dataQuery={`academicInformation.collegeAffiliationDetails.collegeDiscipline.disciplineName`}
                clarificationQuery={`academicInformation.collegeAffiliationDetails.collegeDiscipline`}
                fieldName="specTypeOfCollege"
                fieldLabel="Specific Type of College(Discipline)"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  label={t("select")}
                  name={"specTypeOfCollege"}
                  value={values["specTypeOfCollege"]}
                  options={[
                    {
                      label: values["specTypeOfCollege"],
                      value: values["specTypeOfCollege"],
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

          {/* 3.5 Recognition Details */}
          <Grid size={12}>
            <Typography variant="h6">
              3.5 {t("Recognition_Details")}
              {requireSpan()}
            </Typography>
          </Grid>
          {ugcSections.map((section) => {
            const dateKey = `${section.name}Date`;
            const sectionLocks =
              clarificationLocks.section3_5[section.name] || {};

            return (
              <Grid size={{ xs: 12, sm: 6 }} key={section.name}>
                <Typography variant="h6" mb={1}>
                  {t(section.label)}
                </Typography>
                <Box ref={(el) => (fieldRefs.current[section.name] = el)}>
                  <FormControl component="fieldset">
                    <ClarifiableField
                      dataQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.recognitionStatus`}
                      clarificationQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.recognitionStatus`}
                      fieldName={section.name}
                      fieldLabel={section.label}
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                      isClarificationDisabled={sectionLocks.lockParent}
                    >
                      <RadioGroup
                        row
                        name={section.name}
                        value={values[section.name]}
                        sx={{ color: "grey" }}
                      >
                        {["Yes", "No", "Not Applicable"].map((option) => (
                          <FormControlLabel
                            disabled={clarificationId}
                            key={option}
                            value={option}
                            control={<Radio sx={{ color: "grey" }} />}
                            label={t(
                              option === "notapplicable"
                                ? "Not applicable"
                                : option.charAt(0).toUpperCase() +
                                    option.slice(1)
                            )}
                          />
                        ))}
                      </RadioGroup>
                    </ClarifiableField>
                  </FormControl>
                </Box>
                {section.showFileAndDate && values[section.name] === "Yes" && (
                  <>
                    <Box
                      display="flex"
                      mt={1}
                      ref={(el) => (fieldRefs.current[section.fileRefId] = el)}
                    >
                      <ClarifiableField
                        dataQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.recognitionDocument`}
                        clarificationQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.recognitionDocument`}
                        fieldName={`${section.name}File`}
                        fieldLabel={section.name}
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                        isClarificationDisabled={sectionLocks.lockChild}
                      >
                        <MuiFileUploadComponent
                          disabled={clarificationId}
                          name={`${section.name}File`}
                          value={values?.[`${section.name}File`]}
                          onClear={() => {}}
                          acceptedFileTypes=".pdf"
                          onFileSelect={(file, error) => {}}
                          onUpload={async (file) => {}}
                          maxFileSizeMB={values.uploadUGCFileSize}
                          fullWidth
                          title={section.label}
                          mediaId={values?.[`${section.name}FileFileId`] || ""}
                          formik={formik}
                        />
                      </ClarifiableField>
                    </Box>

                    <Box
                      mt={2}
                      ref={(el) => (fieldRefs.current[section.dateRefId] = el)}
                    >
                      <ClarifiableField
                        dataQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.dateOfRecognition`}
                        clarificationQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.dateOfRecognition`}
                        fieldName={dateKey}
                        fieldLabel="Select date (DD-MM-YYYY)"
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                        isClarificationDisabled={sectionLocks.lockChild}
                      >
                        <DatePicker
                          disabled={clarificationId}
                          fullWidth
                          views={["year", "month", "day"]}
                          label={`${t("Select_Date")} (MM-YYYY)`}
                          name={dateKey}
                          value={
                            values?.[dateKey] ? dayjs(values?.[dateKey]) : null
                          }
                          slotProps={{
                            textField: {
                              required: true,
                              size: "small",
                            },
                          }}
                        />
                      </ClarifiableField>
                    </Box>
                  </>
                )}
              </Grid>
            );
          })}

          {/* 3.6 Programme Details */}
          <Grid size={12}>
            <Typography variant="h6">
              3.6 {t("Programme_Details")}
              {requireSpan()}
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ p: 1 }}>
              <Typography variant="subtitle1" pb={2}>
                {t("Number_of_programmes")} ({t("level_wise")}).
              </Typography>

              {formik?.values?.programmes.length > 0 &&
                formik?.values?.programmes.map((prog, pIndex) => (
                  <Box key={`programme-${pIndex}`}>
                    <Grid
                      container
                      spacing={2}
                      alignItems="center"
                      justifyContent={"center"}
                      sx={{ borderBottom: "2px dashed #ccc", py: 1 }}
                    >
                      <Grid size={6}>
                        <Typography variant="subtitle1">
                          {t("Level")}
                        </Typography>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`level-${pIndex}`] = el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`academicInformation.academicProgramDetails.totalProgramsByLevel.${pIndex}.level.levelName`}
                            clarificationQuery={`academicInformation.academicProgramDetails.totalProgramsByLevel.${pIndex}.level`}
                            fieldName={`programmes[${pIndex}].level`}
                            fieldLabel="Level"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <SelectDropdown
                              disabled={clarificationId}
                              autoComplete="off"
                              fullWidth
                              name={`programmes[${pIndex}].level`}
                              value={prog.levelName}
                              options={[
                                {
                                  label: prog.levelName,
                                  value: prog.levelName,
                                },
                              ]}
                              sx={styeleTextDropdwon}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>

                      <Grid size={6}>
                        <Typography variant="subtitle1">
                          {t("No_of_Programmes")}
                        </Typography>
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`numberOfPrograms-${pIndex}`] =
                              el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`academicInformation.academicProgramDetails.totalProgramsByLevel.${pIndex}.numberOfPrograms`}
                            clarificationQuery={`academicInformation.academicProgramDetails.totalProgramsByLevel.${pIndex}.numberOfPrograms`}
                            fieldName={`programmes[${pIndex}].numberOfProgrammes`}
                            fieldLabel="No. of Programmes"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                            // APPLY LOCK: Disable Level (Parent) if any Discipline (Child) has clarification
                            isClarificationDisabled={
                              clarificationLocks.section3_6[pIndex]?.lockParent
                            }
                          >
                            <TextField
                              disabled={clarificationId}
                              autoComplete="off"
                              fullWidth
                              name={`programmes[${pIndex}].numberOfProgrammes`}
                              value={prog.numberOfProgrammes}
                              sx={textField}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>

                      {/* Discipline Section */}
                      <Grid size={12}>
                        <Box>
                          {prog?.disciplines?.length > 0 &&
                            prog?.disciplines.map((d, dIndex) => {
                              const levelId = prog.level;
                              // APPLY LOCK: Child fields locked if Parent (Level) has clarification
                              const isChildLocked =
                                clarificationLocks.section3_6[pIndex]
                                  ?.lockChildren;

                              return (
                                <Box
                                  border={1}
                                  p={2}
                                  borderRadius={2}
                                  mt={1}
                                  key={`disc-${pIndex}-${dIndex}`}
                                >
                                  <Grid container spacing={2}>
                                    <Grid size={12}>
                                      <Typography variant="subtitle1" mt={2}>
                                        {t("List_of_programmes")} {dIndex + 1}
                                      </Typography>
                                    </Grid>

                                    {/* Degree (Select) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 6,
                                        xl: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        {t("Degree")}
                                      </Typography>
                                      <Box
                                        ref={(el) =>
                                          (fieldRefs.current[
                                            `degreeName-${levelId}-${dIndex}`
                                          ] = el)
                                        }
                                      >
                                        <ClarifiableField
                                          dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.degreeName.programName`}
                                          clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.degreeName`}
                                          fieldName={`programmes[${pIndex}].disciplines[${dIndex}].degree`}
                                          fieldLabel="Degree"
                                          values={values}
                                          openClarificationDialog={
                                            openClarificationDialog
                                          }
                                          isClarificationDisabled={
                                            isChildLocked
                                          }
                                        >
                                          <SelectDropdown
                                            disabled={clarificationId}
                                            autoComplete="off"
                                            fullWidth
                                            name={`programmes[${pIndex}].disciplines[${dIndex}].degree`}
                                            value={d.degree}
                                            options={[
                                              {
                                                label: d.degree,
                                                value: d.degree,
                                              },
                                            ]}
                                            sx={styeleTextDropdwon}
                                          />
                                        </ClarifiableField>
                                      </Box>
                                    </Grid>
                                    {/* Specialization (Text) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 6,
                                        xl: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        {t("Specialization")}
                                        <HelpTooltip
                                          title={
                                            'Enter "Not Applicable" If you do not have any Specialization'
                                          }
                                        />
                                      </Typography>
                                      <Box
                                        ref={(el) =>
                                          (fieldRefs.current[
                                            `specializationName-${levelId}-${dIndex}`
                                          ] = el)
                                        }
                                      >
                                        <ClarifiableField
                                          dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.specializationName`}
                                          clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.specializationName`}
                                          fieldName={`programmes[${pIndex}].disciplines[${dIndex}].specialization`}
                                          fieldLabel="Specialization"
                                          values={values}
                                          openClarificationDialog={
                                            openClarificationDialog
                                          }
                                          isClarificationDisabled={
                                            isChildLocked
                                          }
                                        >
                                          <TextField
                                            disabled={clarificationId}
                                            fullWidth
                                            name={`programmes[${pIndex}].disciplines[${dIndex}].specialization`}
                                            value={d.specialization}
                                            sx={textField}
                                          />
                                        </ClarifiableField>
                                      </Box>
                                    </Grid>

                                    {/* Department (Text) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 6,
                                        xl: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        {t("Department")}
                                        <HelpTooltip
                                          title={
                                            'Enter "Not Applicable" If you do not have any Department'
                                          }
                                        />
                                      </Typography>
                                      <Box
                                        ref={(el) =>
                                          (fieldRefs.current[
                                            `departmentName-${levelId}-${dIndex}`
                                          ] = el)
                                        }
                                      >
                                        <ClarifiableField
                                          dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.departmentName`}
                                          clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.departmentName`}
                                          fieldName={`programmes[${pIndex}].disciplines[${dIndex}].department`}
                                          fieldLabel="Department"
                                          values={values}
                                          openClarificationDialog={
                                            openClarificationDialog
                                          }
                                          isClarificationDisabled={
                                            isChildLocked
                                          }
                                        >
                                          <TextField
                                            disabled={clarificationId}
                                            fullWidth
                                            name={`programmes[${pIndex}].disciplines[${dIndex}].department`}
                                            value={d.department}
                                            sx={textField}
                                          />
                                        </ClarifiableField>
                                      </Box>
                                    </Grid>

                                    {/* University Affiliated */}
                                    {values?.typeOfCollege !==
                                      "Stand-alone Institution" && (
                                      <Grid
                                        size={{
                                          xs: 12,
                                          md: 6,
                                          xl: 4,
                                        }}
                                      >
                                        <Typography variant="subtitle1">
                                          {t("University_affiliated_to")}
                                        </Typography>
                                        <Box
                                          ref={(el) =>
                                            (fieldRefs.current[
                                              `universityAffiliated-${levelId}-${dIndex}`
                                            ] = el)
                                          }
                                        >
                                          <ClarifiableField
                                            dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.universityAffiliated.universityName`}
                                            clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.universityAffiliated`}
                                            fieldName={`programmes[${pIndex}].disciplines[${dIndex}].universityAffiliated`}
                                            fieldLabel="University affiliated to"
                                            values={values}
                                            openClarificationDialog={
                                              openClarificationDialog
                                            }
                                            isClarificationDisabled={
                                              isChildLocked
                                            }
                                          >
                                            <SelectDropdown
                                              disabled={clarificationId}
                                              autoComplete="off"
                                              fullWidth
                                              name={`programmes[${pIndex}].disciplines[${dIndex}].universityAffiliated`}
                                              value={d["universityAffiliated"]}
                                              options={[
                                                {
                                                  label:
                                                    d["universityAffiliated"],
                                                  value:
                                                    d["universityAffiliated"],
                                                },
                                              ]}
                                              sx={styeleTextDropdwon}
                                            />
                                          </ClarifiableField>
                                        </Box>
                                      </Grid>
                                    )}

                                    {/* SRA Recognition (Text) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 6,
                                        xl: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        {t("SRA_Recognition")}
                                      </Typography>
                                      <Box
                                        ref={(el) =>
                                          (fieldRefs.current[
                                            `sraRecognitionStatus-${levelId}-${dIndex}`
                                          ] = el)
                                        }
                                      >
                                        <ClarifiableField
                                          dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.sraRecognitionStatus.sraName`}
                                          clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.sraRecognitionStatus`}
                                          fieldName={`programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`}
                                          fieldLabel=" SRA Recognition"
                                          values={values}
                                          openClarificationDialog={
                                            openClarificationDialog
                                          }
                                          isClarificationDisabled={
                                            isChildLocked
                                          }
                                        >
                                          <SelectDropdown
                                            disabled={clarificationId}
                                            autoComplete="off"
                                            fullWidth
                                            name={`programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`}
                                            value={d["sRARecognition"]}
                                            options={[
                                              {
                                                label: d["sRARecognition"],
                                                value: d["sRARecognition"],
                                              },
                                            ]}
                                            sx={styeleTextDropdwon}
                                          />
                                        </ClarifiableField>
                                      </Box>
                                    </Grid>

                                    {/* Status of Affiliation */}
                                    {values?.typeOfCollege !==
                                      "Stand-alone Institution" && (
                                      <Grid
                                        size={{
                                          xs: 12,
                                          md: 6,
                                          xl: 4,
                                        }}
                                      >
                                        <Typography variant="subtitle1">
                                          {t("Status_of_Affiliation")}
                                        </Typography>
                                        <Box
                                          ref={(el) =>
                                            (fieldRefs.current[
                                              `affiliationStatus-${levelId}-${dIndex}`
                                            ] = el)
                                          }
                                        >
                                          <ClarifiableField
                                            dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.affiliationStatus.affiliationStatusName`}
                                            clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${levelId}.${dIndex}.affiliationStatus`}
                                            fieldName={`programmes[${pIndex}].disciplines[${dIndex}].statusOfAffilation`}
                                            fieldLabel="Status of Affiliation"
                                            values={values}
                                            openClarificationDialog={
                                              openClarificationDialog
                                            }
                                            isClarificationDisabled={
                                              isChildLocked
                                            }
                                          >
                                            <SelectDropdown
                                              disabled={clarificationId}
                                              autoComplete="off"
                                              fullWidth
                                              name={`programmes[${pIndex}].disciplines[${dIndex}].statusOfAffilation`}
                                              value={d["statusOfAffilation"]}
                                              options={[
                                                {
                                                  label:
                                                    d["statusOfAffilation"],
                                                  value:
                                                    d["statusOfAffilation"],
                                                },
                                              ]}
                                              sx={styeleTextDropdwon}
                                            />
                                          </ClarifiableField>
                                        </Box>
                                      </Grid>
                                    )}
                                  </Grid>
                                </Box>
                              );
                            })}
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                ))}
            </Box>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Box display={"flex"} justifyContent={"center"}>
              <Button
                onClick={handleSubmit}
                variant="contained"
                disabled={loading || payload === null ? true : false}
                loading={loading}
                loadingPosition="start"
              >
                {" "}
                {loading ? "Saving..." : t("save")}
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
