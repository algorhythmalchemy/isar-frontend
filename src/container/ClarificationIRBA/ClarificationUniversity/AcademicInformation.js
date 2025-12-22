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
import { clarificationStep3University } from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useSelector } from "react-redux";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import { useFormik } from "formik";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";
import ClarifiableField from "@/components/Clarification/ClarifiableField";
import { handleAcademicInfoUni } from "../formikHelpers";
import {
  buildClarificationDataForAcadamicInfoUni,
  useClarificationMapperForUniAcadanicInfo,
} from "@/components/Clarification/clarificationmapperForUniAcadamicInfo";
import { deepMerge } from "@/components/Clarification/clarificationConstants";
import NaaCLoader from "@/components/NaaCLoader";
import { useTranslation } from "react-i18next";

export default function AcademicInformation({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const theme = useTheme();
  const { notify } = useNotifier();
  const { t } = useTranslation();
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
    // 3.1 SRA Compliance
    isOffersRecognizedPrograms: "sraCompliance.isOffersRecognizedPrograms",
    "sraRecognitions[${index}].sraRecognition":
      "sraCompliance.recognizedPrograms[${index}].selectedSra",
    "sraRecognitions[${index}].isSRAFile":
      "sraCompliance.recognizedPrograms[${index}].recognitionDocument",

    // 3.2 Regional Centres / Campuses
    isRecognized: "recognizedRegionalUnits.isRecognized",

    "campuses[${index}].nameofcampus":
      "recognizedRegionalUnits.recognizedRegionalUnitsList[${index}].campusName",
    "campuses[${index}].uploadUGC":
      "recognizedRegionalUnits.recognizedRegionalUnitsList[${index}].approvalDocument",
    "campuses[${index}].country":
      "recognizedRegionalUnits.recognizedRegionalUnitsList[${index}].country",
    "campuses[${index}].state":
      "recognizedRegionalUnits.recognizedRegionalUnitsList[${index}].state",
    "campuses[${index}].address":
      "recognizedRegionalUnits.recognizedRegionalUnitsList[${index}].address",

    // 3.3 UGC Recognition Details
    section2f: "ugcRecognitionDetails.section2f.recognitionStatus",
    section2fFile: "ugcRecognitionDetails.section2f.recognitionDocument",
    section2fDate: "ugcRecognitionDetails.section2f.dateOfRecognition",

    section12B: "ugcRecognitionDetails.section12b.recognitionStatus",
    section12BFile: "ugcRecognitionDetails.section12b.recognitionDocument",
    section12BDate: "ugcRecognitionDetails.section12b.dateOfRecognition",

    section3: "ugcRecognitionDetails.section3.recognitionStatus",
    section3File: "ugcRecognitionDetails.section3.recognitionDocument",
    section3Date: "ugcRecognitionDetails.section3.dateOfRecognition",

    // 3.4 Parent Ministry Jurisdiction
    isUnderJurisdiction: "parentMinistryJurisdiction.isUnderJurisdiction",
    isUniversitystatecentral: "parentMinistryJurisdiction.jurisdictionType",
    nameofministry: "parentMinistryJurisdiction.nameOfTheMinistry",
    isministryFile: "parentMinistryJurisdiction.jurisdictionDocument",

    // 3.5 Academic Programme Details
    // Part 1: Level-wise program counts
    "programmes[${index}].level":
      "academicProgramDetails.totalProgramsByLevel[${index}].level",
    "programmes[${index}].numberOfProgrammes":
      "academicProgramDetails.totalProgramsByLevel[${index}].numberOfPrograms",

    // Part 2: Discipline details by level
    "programmes[${pIndex}].disciplines[${dIndex}].degree":
      "academicProgramDetails.programDisciplinesByLevel.[LEVEL_ID][${dIndex}].degreeName",
    "programmes[${pIndex}].disciplines[${dIndex}].department":
      "academicProgramDetails.programDisciplinesByLevel.[LEVEL_ID][${dIndex}].departmentName",
    "programmes[${pIndex}].disciplines[${dIndex}].specialization":
      "academicProgramDetails.programDisciplinesByLevel.[LEVEL_ID][${dIndex}].specializationName",
    "programmes[${pIndex}].disciplines[${dIndex}].sRARecognition":
      "academicProgramDetails.programDisciplinesByLevel.[LEVEL_ID][${dIndex}].sraRecognitionStatus",
  };

  const closeClarificationDialog = () =>
    setClarificationDialog((prev) => ({ ...prev, open: false }));

  const getClarificationPayload = useClarificationMapperForUniAcadanicInfo(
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

      const updatedFormikValues = {
        ...formik.values,
        clarificationData: removedClarificationData,
      };

      const savePayload = getClarificationPayload(updatedFormikValues);

      setPayload(savePayload);
      // Update formik's state so the UI reflects the change
      await formik.setFieldValue("clarificationData", removedClarificationData);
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
    const updatedFormikValues2 = {
      ...formik.values,
      clarificationData: newClarificationData,
    };

    const savePayload = getClarificationPayload(updatedFormikValues2);

    setPayload(savePayload);
    await formik.setFieldValue("clarificationData", newClarificationData);
    closeClarificationDialog();
  };

  const handleSubmit = async () => {
    setLoading(false);
    const merged = deepMerge(clarificationData, payload);

    try {
      const res = await clarificationStep3University(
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
      isSRA: "",
      sraRecognitions: [
        {
          sraRecognition: "",
          isSRAFile: "",
          isSRAFileId: null,
          isSRAFileUrl: null,
          isUploadPending: false,
        },
      ],
      isSRAFileSize: 2,
      isSRAFileType: ".pdf",

      isRecognized: "",

      hasRegionalCentre: "",
      campuses: [
        {
          nameofcampus: "",
          uploadUGC: null,
          uploadUGCFileId: null,
          uploadUGCFileUrl: null,
          country: "",
          state: "",
          address: "",
          isUploadPending: false,
        },
      ],
      uploadUGCFileSize: 2,

      section2f: "",
      section2fFile: "",
      section2fFileSize: 2,
      section2fFileId: null,
      section2fFileUrl: null,
      section2fDate: null,

      section12B: "",
      section12BFile: "",
      section12BFileSize: 2,
      section12BFileId: null,
      section12BFileUrl: null,
      section12BDate: null,

      section3: "",
      section3File: "",
      section3FileSize: 2,
      section3FileId: null,
      section3FileUrl: null,
      section3Date: null,

      isUniversityministry: "",
      isUniversitystatecentral: "",

      nameofministry: null,
      isministryFile: "",
      isministryFileSize: 2,
      isministryFileId: null,
      isministryFileUrl: null,

      programmeslevel: null,
      programmes: [
        {
          level: "",
          levelName: "",
          numberOfProgrammes: "",
          disciplines: [],
        },
      ],
      department: "",
      specialization: "",
      srarecongnization: "",

      degree: "",
    },
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: (values) => {},
  });

  const { values } = formik;
  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };

  const ugcSections = [
    {
      label: "Section_2(f)_of_the_UGC_Act",
      name: "section2f",
      showFileAndDate: true,
      statusFieldId: "recognitionStatus",
      docFieldId: "section2f.recognitionDocument",
      dateFieldId: "dateOfRecognition",
    },
    {
      label: "Section_12B_of_the_UGC_Act",
      name: "section12B",
      statusFieldId: "section12b.recognitionStatus",
      docFieldId: "section12b.recognitionDocument",
      dateFieldId: "section12b.dateOfRecognition",
      showFileAndDate: true,
    },
    {
      label: "Section_3_of_the_UGC_Act",
      name: "section3",
      showFileAndDate: true,
      statusFieldId: "section3.recognitionStatus",
      docFieldId: "section3.recognitionDocument",
      dateFieldId: "section3.dateOfRecognition",
    },
  ];

  const handlePreData = async (data) => {
    await handleAcademicInfoUni(formik, data);

    if (data?.parentMinistryJurisdiction?.nameOfTheMinistry) {
      const ministryObj = data.parentMinistryJurisdiction.nameOfTheMinistry;

      if (ministryObj.centralMinistryName) {
        await formik.setFieldValue(
          "nameofministry",
          ministryObj.centralMinistryName
        );
      } else if (ministryObj.stateMinistryName) {
        await formik.setFieldValue(
          "nameofministry",
          ministryObj.stateMinistryName
        );
      }
    }
  };

  useEffect(() => {
    if (onUnsavedChanges) {
      onUnsavedChanges(payload !== null);
    }
  }, [payload, onUnsavedChanges]);

  useEffect(() => {
    const data = previewData?.academicInformation || null;
    if (data) {
      handlePreData(data);
    }
  }, [previewData]);

  useEffect(() => {
    if (clarificationData && formik.values.programmes.length > 0) {
      const newClarificationData = buildClarificationDataForAcadamicInfoUni(
        clarificationData,
        clarificationFieldPathMap,
        formik.values
      );
      formik.setFieldValue("clarificationData", newClarificationData);
    }
  }, [clarificationData, formik.values.programmes]);

  // =============== START CLARIFICATION LOCK LOGIC ===============
  const clarificationLocks = useMemo(() => {
    const cData = formik.values.clarificationData || {};

    // Helper to check if clarification is active
    const isLocked = (key) => cData[key]?.isClarificationRequired === true;

    // --- 3.1 Logic ---
    const is31ParentActive = isLocked("isOffersRecognizedPrograms");
    const is31ChildActive = values.sraRecognitions?.some(
      (item, idx) =>
        isLocked(`sraRecognitions[${idx}].sraRecognition`) ||
        isLocked(`sraRecognitions[${idx}].isSRAFile`)
    );

    // --- 3.2 Logic ---
    const is32ParentActive = isLocked("isRecognized");
    const is32ChildActive = values.campuses?.some(
      (item, idx) =>
        isLocked(`campuses[${idx}].nameofcampus`) ||
        isLocked(`campuses[${idx}].uploadUGC`) ||
        isLocked(`campuses[${idx}].country`) ||
        isLocked(`campuses[${idx}].state`) ||
        isLocked(`campuses[${idx}].address`)
    );

    // --- 3.3 Logic (UGC Sections) ---
    const getUgcLocks = (sectionName) => {
      const parentActive = isLocked(sectionName);
      const childActive =
        isLocked(`${sectionName}File`) || isLocked(`${sectionName}Date`);
      return {
        parentLocked: childActive,
        childLocked: parentActive,
      };
    };

    // --- 3.4 Logic ---
    const is34ParentActive = isLocked("isUnderJurisdiction");
    const is34ChildActive =
      isLocked("isUniversitystatecentral") ||
      isLocked("nameofministry") ||
      isLocked("isministryFile");

    // --- 3.5 Programme Details Logic ---
    const section3_5_Programmes = (values.programmes || []).map(
      (prog, pIndex) => {
        const parentKey = `programmes[${pIndex}].numberOfProgrammes`;
        const isParentLocked = isLocked(parentKey);

        // Check if ANY child field in ANY discipline row for this programme is locked
        const isAnyChildLocked = prog.disciplines?.some((disc, dIndex) => {
          const prefix = `programmes[${pIndex}].disciplines[${dIndex}]`;
          return (
            isLocked(`${prefix}.degree`) ||
            isLocked(`${prefix}.department`) ||
            isLocked(`${prefix}.specialization`) ||
            isLocked(`${prefix}.sRARecognition`)
          );
        });

        return {
          lockParent: isAnyChildLocked,
          lockChildren: isParentLocked,
        };
      }
    );

    return {
      section3_1: {
        lockParent: is31ChildActive,
        lockChild: is31ParentActive,
      },
      section3_2: {
        lockParent: is32ChildActive,
        lockChild: is32ParentActive,
      },
      section3_3: {
        section2f: getUgcLocks("section2f"),
        section12B: getUgcLocks("section12B"),
        section3: getUgcLocks("section3"),
      },
      section3_4: {
        lockParent: is34ChildActive,
        lockChild: is34ParentActive,
      },
      section3_5_Programmes,
    };
  }, [formik.values.clarificationData, values]);
  // =============== END CLARIFICATION LOCK LOGIC ===============

  const fieldRefs = useRef({});
  useEffect(() => {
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
      // --- 3.1 SRA ---
      if (fieldIdLower.includes("isoffersrecognizedprograms"))
        return "selectedSra";
      if (
        fieldIdLower.includes("srarecongnitions") ||
        fieldIdLower.includes("sracompliance.recognizedprograms")
      ) {
        if (fieldIdLower.includes("selectedsra")) return "selectedSra";
        if (fieldIdLower.includes("recognitiondocument"))
          return "recognitionDocument";
      }

      // --- 3.2 Regional Units ---
      if (fieldIdLower.includes("recognizedregionalunits.isrecognized"))
        return "isRecognized";
      if (fieldIdLower.includes("recognizedregionalunitslist")) {
        if (fieldIdLower.includes("campusname")) return "campusName";
        if (fieldIdLower.includes("approvaldocument"))
          return "approvalDocument";
        if (fieldIdLower.includes("country")) return "country";
        if (fieldIdLower.includes("state")) return "state";
        if (fieldIdLower.includes("address")) return "address";
      }

      // --- 3.3 UGC Recognition ---
      // Logic for 2(f)
      if (fieldIdLower.includes("section2f")) {
        if (fieldIdLower.includes("recognitionstatus"))
          return "recognitionStatus";
        if (fieldIdLower.includes("recognitiondocument"))
          return "section2f.recognitionDocument";
        if (fieldIdLower.includes("dateofrecognition"))
          return "dateOfRecognition";
      }
      // Logic for 12B
      if (fieldIdLower.includes("section12b")) {
        if (fieldIdLower.includes("recognitionstatus"))
          return "section12b.recognitionStatus";
        if (fieldIdLower.includes("recognitiondocument"))
          return "section12b.recognitionDocument";
        if (fieldIdLower.includes("dateofrecognition"))
          return "section12b.dateOfRecognition";
      }
      // Logic for Section 3
      if (fieldIdLower.includes("section3")) {
        if (fieldIdLower.includes("recognitionstatus"))
          return "section3.recognitionStatus";
        if (fieldIdLower.includes("recognitiondocument"))
          return "section3.recognitionDocument";
        if (fieldIdLower.includes("dateofrecognition"))
          return "section3.dateOfRecognition";
      }

      // --- 3.4 Parent Ministry ---
      if (fieldIdLower.includes("isunderjurisdiction"))
        return "isUniversityministry";
      if (fieldIdLower.includes("jurisdictiontype")) return "jurisdictionType";
      if (fieldIdLower.includes("nameoftheministry"))
        return "nameOfTheMinistry";
      if (fieldIdLower.includes("jurisdictiondocument"))
        return "jurisdictionDocument";

      // --- 3.5 Academic Programmes ---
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
        if (fieldIdLower.includes("srarecognitionstatus"))
          return "sraRecognitionStatus";
      }

      return fieldId;
    };

    let baseKey = getRefKey();
    let finalRefKey = baseKey;

    // 3. Handle Indices for Arrays
    if (targetField.fieldIndex !== undefined) {
      if (baseKey.includes("level") || baseKey.includes("numberOfPrograms")) {
        finalRefKey = `${baseKey}-${targetField.fieldIndex}`;
      } else if (targetField.levelId !== undefined) {
        // This handles the Program Discipline nested structure
        finalRefKey = `${baseKey}-${targetField.levelId}-${targetField.fieldIndex}`;
      } else {
        // General Dash Index for SRA and Campuses
        finalRefKey = `${baseKey}-${targetField.fieldIndex}`;
      }
    }

    // 4. Conditional Opening Logic (Force UI to show fields if hidden)
    let needsReRender = false;

    // Open SRA sub-fields
    if (
      finalRefKey.includes("-") &&
      (finalRefKey.startsWith("selectedSra") ||
        finalRefKey.startsWith("recognitionDocument")) &&
      values.isSRA !== "yes"
    ) {
      formik.setFieldValue("isSRA", "yes");
      needsReRender = true;
    }

    // Open Regional Unit sub-fields
    if (
      finalRefKey.includes("campusName") ||
      finalRefKey.includes("country") ||
      finalRefKey.includes("address")
    ) {
      if (values.hasRegionalCentre !== "yes") {
        formik.setFieldValue("hasRegionalCentre", "yes");
        needsReRender = true;
      }
    }

    // Open Jurisdiction sub-fields
    if (
      [
        "jurisdictionType",
        "nameOfTheMinistry",
        "jurisdictionDocument",
      ].includes(finalRefKey) &&
      values.isUniversityministry !== "yes"
    ) {
      formik.setFieldValue("isUniversityministry", "yes");
      needsReRender = true;
    }

    // UGC Recognition Logic
    if (
      finalRefKey.includes("recognitionDocument") ||
      finalRefKey.includes("dateOfRecognition")
    ) {
      const section =
        finalRefKey.split(".")[0] ||
        (finalRefKey.includes("section2f") ? "section2f" : "");
      if (section && values[section] !== "Yes") {
        formik.setFieldValue(section, "Yes");
        needsReRender = true;
      }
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
          {/* 3.1 Does the university */}

          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["selectedSra"] = el)}>
              <FormControl required>
                <Typography variant="h6">
                  3.1{" "}
                  {t(
                    "Does_the_university_offer_any_programmes_recognized_by_any_other_Statutory_Regulatory_Authority"
                  )}{" "}
                  ({t("SRA")}){requireSpan()}
                </Typography>
                <ClarifiableField
                  dataQuery="academicInformation.sraCompliance.isOffersRecognizedPrograms"
                  clarificationQuery="academicInformation.sraCompliance"
                  fieldName="isOffersRecognizedPrograms"
                  fieldLabel="Does the university offer any programmes recognized by any other Statutory Regulatory Authority (SRA)?"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                  isClarificationDisabled={
                    clarificationLocks.section3_1.lockParent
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
                    />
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
                              fieldLabel="Select"
                              values={values}
                              openClarificationDialog={openClarificationDialog}
                              isClarificationDisabled={
                                clarificationLocks.section3_1.lockChild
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
                            display={"flex"}
                            alignItems="center"
                            justifyContent={"flex-start"}
                            mt={5}
                          >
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
                                fieldLabel="Choose a file"
                                values={values}
                                openClarificationDialog={
                                  openClarificationDialog
                                }
                                isClarificationDisabled={
                                  clarificationLocks.section3_1.lockChild
                                }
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
                              </ClarifiableField>
                            </Box>
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                  </React.Fragment>
                );
              })}
          </Grid>
          {/* 3.2 Does the university have a duly recognized */}

          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["isRecognized"] = el)}>
              <FormControl required>
                <Typography variant="h6">
                  3.2{" "}
                  {t(
                    "Does_the_university_have_a_duly_recognized_Regional_Centre_Offshore_off_campus_multiple_campus_PG_Center"
                  )}
                  {requireSpan()}
                </Typography>
                <ClarifiableField
                  dataQuery="academicInformation.recognizedRegionalUnits.isRecognized"
                  clarificationQuery="academicInformation.recognizedRegionalUnits"
                  fieldName="isRecognized"
                  fieldLabel="Is the university recognized by the relevant authorities?"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                  isClarificationDisabled={
                    clarificationLocks.section3_2.lockParent
                  }
                >
                  <RadioGroup
                    row
                    name="hasRegionalCentre"
                    value={values.hasRegionalCentre}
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

          {values.hasRegionalCentre === "yes" &&
            values.campuses.map((campus, index) => (
              <React.Fragment key={index}>
                <Box border={1} p={2} borderRadius={2}>
                  <Grid container spacing={2} rowGap={4}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Typography variant="h6">
                        {t("Name_of_the_Campus_Centre")}
                      </Typography>
                      <Box
                        ref={(el) =>
                          (fieldRefs.current[`campusName-${index}`] = el)
                        }
                      >
                        <ClarifiableField
                          dataQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.campusName`}
                          clarificationQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.campusName`}
                          fieldName={`campuses[${index}].nameofcampus`}
                          fieldLabel="Name of the University"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                          isClarificationDisabled={
                            clarificationLocks.section3_2.lockChild
                          }
                        >
                          <TextField
                            disabled={clarificationId}
                            autoComplete="off"
                            fullWidth
                            label={t("Name_of_the_University")}
                            name={`campuses[${index}].nameofcampus`}
                            value={campus.nameofcampus}
                            size="medium"
                            sx={textField}
                          />
                        </ClarifiableField>
                      </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                      <Typography variant="h6">
                        {t(
                          "Upload_UGC_MoE_approval_letter_provision_in_the_university_act"
                        )}
                      </Typography>
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="flex-start"
                        mt={1}
                      >
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`approvalDocument-${index}`] =
                              el)
                          }
                        >
                          <ClarifiableField
                            dataQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.approvalDocument`}
                            clarificationQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.approvalDocument`}
                            fieldName={`campuses[${index}].uploadUGC`}
                            fieldLabel="Upload UGC/MoE approval letter/provision in the university act"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                            isClarificationDisabled={
                              clarificationLocks.section3_2.lockChild
                            }
                          >
                            <MuiFileUploadComponent
                              disabled={clarificationId}
                              name={`campuses[${index}].uploadUGC`}
                              value={campus.uploadUGC || null}
                              onClear={() => {}}
                              acceptedFileTypes=".pdf"
                              onFileSelect={(file, error) => {}}
                              onUpload={async (file) => {}}
                              maxFileSizeMB={values.uploadUGCFileSize}
                              fullWidth
                              title={"Choose a file"}
                              mediaId={
                                values?.campuses?.[index]?.uploadUGCFileId || ""
                              }
                              formik={formik}
                            />
                          </ClarifiableField>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                      <Box
                        ref={(el) =>
                          (fieldRefs.current[`country-${index}`] = el)
                        }
                      >
                        <ClarifiableField
                          dataQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.country`}
                          clarificationQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.country`}
                          fieldName={`campuses[${index}].country`}
                          fieldLabel="country"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                          isClarificationDisabled={
                            clarificationLocks.section3_2.lockChild
                          }
                        >
                          <FormControl component="fieldset">
                            <RadioGroup
                              sx={{ color: "grey" }}
                              row
                              name={`campuses[${index}].country`}
                              value={campus.country}
                            >
                              <Typography
                                variant="h6"
                                mt={0.5}
                                fontWeight={500}
                                color="black"
                                px={1}
                              >
                                {t("Country")}
                              </Typography>
                              <FormControlLabel
                                disabled={clarificationId}
                                value="yes"
                                control={<Radio sx={{ color: "grey" }} />}
                                label={t("India")}
                              />
                              <FormControlLabel
                                disabled={clarificationId}
                                value="no"
                                control={<Radio sx={{ color: "grey" }} />}
                                label={t("Other")}
                              />
                            </RadioGroup>
                          </FormControl>
                        </ClarifiableField>
                      </Box>
                      <Box
                        ref={(el) => (fieldRefs.current[`state-${index}`] = el)}
                      >
                        <ClarifiableField
                          dataQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.state.stateName`}
                          clarificationQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.state`}
                          fieldName={`campuses[${index}].state`}
                          fieldLabel="Select"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                          isClarificationDisabled={
                            clarificationLocks.section3_2.lockChild
                          }
                        >
                          {campus.country === "yes" ? (
                            <SelectDropdown
                              disabled={clarificationId}
                              fullWidth
                              label={t("select")}
                              name={`campuses[${index}].state`}
                              value={campus.state}
                              options={[
                                { label: campus.state, value: campus.state },
                              ]}
                              sx={styeleTextDropdwon}
                              MenuProps={{
                                PaperProps: {
                                  sx: {
                                    borderRadius: "10px",
                                    boxShadow:
                                      "0px 4px 20px rgba(0, 0, 0, 0.1)",
                                    px: 14,
                                    py: 5,
                                  },
                                },
                                MenuListProps: {
                                  disablePadding: true,
                                },
                              }}
                            />
                          ) : (
                            <TextField
                              disabled={clarificationId}
                              fullWidth
                              label="Enter Country Name"
                              name={`campuses[${index}].state`}
                              value={campus.state}
                              sx={textField}
                            />
                          )}
                        </ClarifiableField>
                      </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }} mt={1.5}>
                      <Typography variant="h6">{t("Address")}</Typography>
                      <Box
                        ref={(el) =>
                          (fieldRefs.current[`address-${index}`] = el)
                        }
                      >
                        <ClarifiableField
                          dataQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.address`}
                          clarificationQuery={`academicInformation.recognizedRegionalUnits.recognizedRegionalUnitsList.${index}.address`}
                          fieldName={`campuses[${index}].address`}
                          fieldLabel="Address"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                          isClarificationDisabled={
                            clarificationLocks.section3_2.lockChild
                          }
                        >
                          <TextField
                            disabled={clarificationId}
                            autoComplete="off"
                            fullWidth
                            label={t("Address")}
                            name={`campuses[${index}].address`}
                            value={campus.address}
                            size="medium"
                            sx={textField}
                          />
                        </ClarifiableField>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </React.Fragment>
            ))}

          {/*3.3 Recognition Details  */}
          <Grid size={12}>
            <Typography variant="h6">
              3.3 {t("Recognition_Details")}
              {requireSpan()}
            </Typography>
          </Grid>
          {ugcSections.map((section) => {
            const dateKey = `${section.name}Date`;
            const sectionLocks =
              clarificationLocks.section3_3[section.name] || {};

            return (
              <Grid size={{ xs: 12, md: 4 }} key={section.name}>
                <Box
                  ref={(el) => (fieldRefs.current[section.statusFieldId] = el)}
                >
                  <ClarifiableField
                    dataQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.recognitionDocument`}
                    clarificationQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.recognitionDocument`}
                    fieldName={section.name}
                    fieldLabel={section.label}
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                    isClarificationDisabled={sectionLocks.parentLocked}
                  >
                    <FormControl component="fieldset">
                      <Typography variant="h6" mb={1}>
                        {t(section.label)}
                      </Typography>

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
                    </FormControl>
                  </ClarifiableField>
                </Box>

                {section.showFileAndDate && values[section.name] === "Yes" && (
                  <>
                    {/* File Upload */}
                    <Box
                      display="flex"
                      mt={1}
                      ref={(el) => (fieldRefs.current[section.docFieldId] = el)}
                    >
                      <ClarifiableField
                        dataQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.recognitionDocument`}
                        clarificationQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.recognitionDocument`}
                        fieldName={`${section.name}File`}
                        fieldLabel={section.label}
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                        isClarificationDisabled={sectionLocks.childLocked}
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
                          mediaId={values?.[`${section.name}FileId`] || ""}
                          formik={formik}
                        />
                      </ClarifiableField>
                    </Box>

                    {/* Date Picker */}
                    <Box
                      ref={(el) =>
                        (fieldRefs.current[section.dateFieldId] = el)
                      }
                    >
                      <ClarifiableField
                        dataQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.dateOfRecognition`}
                        clarificationQuery={`academicInformation.ugcRecognitionDetails.${section.name.toLowerCase()}.dateOfRecognition`}
                        fieldName={dateKey}
                        fieldLabel={`Select date for ${section.label}`}
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                        isClarificationDisabled={sectionLocks.childLocked}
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
                              style: textField,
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
          {/*3.4 Is the university direct under the purview of the parent Ministry/Authority?*/}
          <Grid size={12}>
            <Typography variant="h6">
              3.4{" "}
              {t(
                "Is_the_university_direct_under_the_purview_of_the_parent_Ministry_Authority"
              )}
              {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["isUniversityministry"] = el)}>
              <ClarifiableField
                dataQuery={`academicInformation.parentMinistryJurisdiction.isUnderJurisdiction`}
                clarificationQuery={`academicInformation.parentMinistryJurisdiction.isUnderJurisdiction`}
                fieldName="isUnderJurisdiction"
                fieldLabel="Is the university direct under the purview of the parent Ministry/Authority?"
                values={values}
                openClarificationDialog={openClarificationDialog}
                isClarificationDisabled={
                  clarificationLocks.section3_4.lockParent
                }
              >
                <FormControl component="fieldset">
                  <RadioGroup
                    sx={{ color: "grey" }}
                    row
                    name="isUniversityministry"
                    value={values.isUniversityministry}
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
                </FormControl>
              </ClarifiableField>
            </Box>
          </Grid>

          {values.isUniversityministry === "yes" && (
            <Grid size={12}>
              <Box ref={(el) => (fieldRefs.current["jurisdictionType"] = el)}>
                <ClarifiableField
                  dataQuery={`academicInformation.parentMinistryJurisdiction.jurisdictionType`}
                  clarificationQuery={`academicInformation.parentMinistryJurisdiction.jurisdictionType`}
                  fieldName="isUniversitystatecentral"
                  fieldLabel="is university state central"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                  isClarificationDisabled={
                    clarificationLocks.section3_4.lockChild
                  }
                >
                  <FormControl component="fieldset">
                    <RadioGroup
                      sx={{ color: "grey" }}
                      row
                      name="isUniversitystatecentral"
                      value={values.isUniversitystatecentral}
                    >
                      <FormControlLabel
                        disabled={clarificationId}
                        value="State"
                        control={<Radio sx={{ color: "grey" }} />}
                        label={t("State")}
                      />
                      <FormControlLabel
                        disabled={clarificationId}
                        value="Central"
                        control={<Radio sx={{ color: "grey" }} />}
                        label={t("Central")}
                      />{" "}
                    </RadioGroup>
                  </FormControl>
                </ClarifiableField>
              </Box>
            </Grid>
          )}

          {["State", "Central"].includes(values.isUniversitystatecentral) && (
            <>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  ref={(el) => (fieldRefs.current["nameOfTheMinistry"] = el)}
                >
                  <ClarifiableField
                    // DYNAMIC DATA QUERY: Check if it's Central or State
                    dataQuery={`academicInformation.parentMinistryJurisdiction.nameOfTheMinistry.${
                      values.isUniversitystatecentral === "Central"
                        ? "centralMinistryName"
                        : "stateMinistryName"
                    }`}
                    clarificationQuery={`academicInformation.parentMinistryJurisdiction.nameOfTheMinistry`}
                    fieldName="nameofministry"
                    fieldLabel="Select"
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                    isClarificationDisabled={
                      clarificationLocks.section3_4.lockChild
                    }
                  >
                    <SelectDropdown
                      disabled={clarificationId}
                      fullWidth
                      label={t("select")}
                      name="nameofministry"
                      value={
                        typeof values.nameofministry === "object" &&
                        values.nameofministry !== null
                          ? values.nameofministry.centralMinistryName ||
                            values.nameofministry.stateMinistryName
                          : values.nameofministry
                      }
                      sx={styeleTextDropdwon}
                      options={
                        values.nameofministry
                          ? [
                              {
                                label:
                                  typeof values.nameofministry === "object" &&
                                  values.nameofministry !== null
                                    ? values.nameofministry
                                        .centralMinistryName ||
                                      values.nameofministry.stateMinistryName
                                    : values.nameofministry,
                                value: values.nameofministry,
                              },
                            ]
                          : []
                      }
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
                      placeholder="Name of the Ministry"
                    />
                  </ClarifiableField>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="flex-start"
                  mt={1}
                >
                  <Box
                    ref={(el) =>
                      (fieldRefs.current["jurisdictionDocument"] = el)
                    }
                  >
                    <ClarifiableField
                      dataQuery={`academicInformation.parentMinistryJurisdiction.jurisdictionDocument`}
                      clarificationQuery={`academicInformation.parentMinistryJurisdiction.jurisdictionDocument`}
                      fieldName="isministryFile"
                      fieldLabel="Upload proof of establishment"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                      isClarificationDisabled={
                        clarificationLocks.section3_4.lockChild
                      }
                    >
                      <MuiFileUploadComponent
                        disabled={clarificationId}
                        name="isministryFile"
                        value={values?.isministryFile}
                        onClear={() => {}}
                        acceptedFileTypes=".pdf"
                        onFileSelect={(file, error) => {}}
                        onUpload={async (file) => {}}
                        maxFileSizeMB={values.isministryFileSize}
                        fullWidth
                        title="Upload proof of establishment"
                        mediaId={values.isministryFileId || ""}
                        formik={formik}
                      />
                    </ClarifiableField>
                  </Box>
                </Box>
              </Grid>
            </>
          )}

          {/*   3.5 Programme Details?*/}
          <Grid size={12}>
            <Typography variant="h6">
              3.5 {t("Programme_Details")} ?{requireSpan()}
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ p: 1 }}>
              <Typography variant="subtitle1" pb={2}>
                {t("Number_of_programmes")} ({t("level_wise")}).
              </Typography>

              {values.programmes.map((prog, pIndex) => (
                <Box key={`programme-${pIndex}`}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid size={5}>
                      <Typography variant="subtitle1">{t("Level")}</Typography>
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
                              { label: prog.levelName, value: prog.levelName },
                            ]}
                            sx={styeleTextDropdwon}
                          />
                        </ClarifiableField>
                      </Box>
                    </Grid>

                    <Grid size={5}>
                      <Typography variant="subtitle1">
                        {t("No_of_Programmes")}
                      </Typography>
                      <Box
                        ref={(el) =>
                          (fieldRefs.current[`numberOfPrograms-${pIndex}`] = el)
                        }
                      >
                        <ClarifiableField
                          dataQuery={`academicInformation.academicProgramDetails.totalProgramsByLevel.${pIndex}.numberOfPrograms`}
                          clarificationQuery={`academicInformation.academicProgramDetails.totalProgramsByLevel.${pIndex}.numberOfPrograms`}
                          fieldName={`programmes[${pIndex}].numberOfProgrammes`}
                          fieldLabel="No. of Programmes"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                          // LOCK PARENT: If any child is locked
                          isClarificationDisabled={
                            clarificationLocks.section3_5_Programmes[pIndex]
                              ?.lockParent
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
                        {prog.disciplines.map((d, dIndex) => {
                          // Get lock state for children of this programme
                          const isChildLocked =
                            clarificationLocks.section3_5_Programmes[pIndex]
                              ?.lockChildren;

                          return (
                            <Box
                              border={1}
                              p={2}
                              borderRadius={2}
                              mt={1}
                              key={dIndex}
                            >
                              <Grid
                                container
                                spacing={2}
                                key={`disc-${pIndex}-${dIndex}`}
                              >
                                <Grid size={12}>
                                  <Typography variant="subtitle1" mt={2}>
                                    {t("List_of_programmes")} {dIndex + 1}
                                  </Typography>
                                </Grid>
                                {/* Degree (Select) */}
                                <Grid size={{ xs: 12, md: 6, xl: 4 }}>
                                  <Typography variant="subtitle1">
                                    {t("Degree")}
                                  </Typography>
                                  <Box
                                    ref={(el) =>
                                      (fieldRefs.current[
                                        `degreeName-${prog.level}-${dIndex}`
                                      ] = el)
                                    }
                                  >
                                    <ClarifiableField
                                      dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${prog.level}.${dIndex}.degreeName.programName`}
                                      clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${prog.level}.${dIndex}.degreeName`}
                                      fieldName={`programmes[${pIndex}].disciplines[${dIndex}].degree`}
                                      fieldLabel="Degree"
                                      values={values}
                                      openClarificationDialog={
                                        openClarificationDialog
                                      }
                                      // LOCK CHILD
                                      isClarificationDisabled={isChildLocked}
                                    >
                                      {" "}
                                      <SelectDropdown
                                        disabled={clarificationId}
                                        autoComplete="off"
                                        fullWidth
                                        name={`programmes[${pIndex}].disciplines[${dIndex}].degree`}
                                        value={d.degree}
                                        options={[
                                          { label: d.degree, value: d.degree },
                                        ]}
                                        sx={styeleTextDropdwon}
                                      />
                                    </ClarifiableField>
                                  </Box>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6, xl: 4 }}>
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
                                        `specializationName-${prog.level}-${dIndex}`
                                      ] = el)
                                    }
                                  >
                                    <ClarifiableField
                                      dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${prog.level}.${dIndex}.specializationName`}
                                      clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${prog.level}.${dIndex}.specializationName`}
                                      fieldName={`programmes[${pIndex}].disciplines[${dIndex}].specialization`}
                                      fieldLabel="Specialization"
                                      values={values}
                                      openClarificationDialog={
                                        openClarificationDialog
                                      }
                                      // LOCK CHILD
                                      isClarificationDisabled={isChildLocked}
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
                                <Grid size={{ xs: 12, md: 6, xl: 4 }}>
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
                                        `departmentName-${prog.level}-${dIndex}`
                                      ] = el)
                                    }
                                  >
                                    <ClarifiableField
                                      dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${prog.level}.${dIndex}.departmentName`}
                                      clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${prog.level}.${dIndex}.departmentName`}
                                      fieldName={`programmes[${pIndex}].disciplines[${dIndex}].department`}
                                      fieldLabel="Department"
                                      values={values}
                                      openClarificationDialog={
                                        openClarificationDialog
                                      }
                                      // LOCK CHILD
                                      isClarificationDisabled={isChildLocked}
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
                                <Grid size={{ xs: 12, md: 6, xl: 4 }}>
                                  <Typography variant="subtitle1">
                                    {t("SRA_Recognition")}
                                  </Typography>
                                  <Box
                                    ref={(el) =>
                                      (fieldRefs.current[
                                        `sraRecognitionStatus-${prog.level}-${dIndex}`
                                      ] = el)
                                    }
                                  >
                                    <ClarifiableField
                                      dataQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${prog.level}.${dIndex}.sraRecognitionStatus.sraName`}
                                      clarificationQuery={`academicInformation.academicProgramDetails.programDisciplinesByLevel.${prog.level}.${dIndex}.sraRecognitionStatus`}
                                      fieldName={`programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`}
                                      fieldLabel=" SRA Recognition"
                                      values={values}
                                      openClarificationDialog={
                                        openClarificationDialog
                                      }
                                      // LOCK CHILD
                                      isClarificationDisabled={isChildLocked}
                                    >
                                      <SelectDropdown
                                        disabled={clarificationId}
                                        fullWidth
                                        name={`programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`}
                                        value={d.sRARecognition}
                                        options={[
                                          {
                                            label: d.sRARecognition,
                                            value: d.sRARecognition,
                                          },
                                        ]}
                                        sx={styeleTextDropdwon}
                                      />
                                    </ClarifiableField>
                                  </Box>
                                </Grid>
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
