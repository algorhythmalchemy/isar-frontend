import { useTheme } from "@emotion/react";
import Box from "@mui/material/Box";
import React, { useEffect, useState, useRef } from "react";
import FeildShower from "../FeildShower";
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
import { fallbackSchema, maxDate, minYear } from "../validationSchemas";
import {
  clarificationStep3University,
  fetchAllStates,
  getacadamicProgrammeLevel,
  getAcdamicDegree,
  getCentralMinistry,
  getsraRecognizationFirstDropdown,
  getStateMinistry,
  getUniversityByStateId,
} from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { useDispatch, useSelector } from "react-redux";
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
import { setLoader } from "@/store/uiHelperSlice";
import { deepMerge } from "@/components/Clarification/clarificationConstants";

export default function AcademicInformation({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const { clarificationId, viewOnly } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  const [sraFirstOption, setSraFirstOption] = useState([]);
  const [levelOption, setLevelOption] = useState([]);
  const [sateOp, setSateOp] = useState([]);
  const [parentMinistryOption, setParentMinistryOption] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedSrs, setSelectedSrs] = useState([]);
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
    // 3.1 SRA Compliance
    "sraRecognitions[${index}].sraRecognition":
      "sraCompliance.recognizedPrograms[${index}].selectedSra",
    "sraRecognitions[${index}].isSRAFile":
      "sraCompliance.recognizedPrograms[${index}].recognitionDocument",

    // 3.2 Regional Centres / Campuses
    "campuses[${index}].nameofcampus":
      "recognizedRegionalUnits[${index}].campusName",
    "campuses[${index}].uploadUGC":
      "recognizedRegionalUnits[${index}].approvalDocument",
    "campuses[${index}].country": "recognizedRegionalUnits[${index}].country",
    "campuses[${index}].state": "recognizedRegionalUnits[${index}].state",
    "campuses[${index}].address": "recognizedRegionalUnits[${index}].address",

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

    if (!field || !message?.trim()) return;

    const newClarificationData = {
      ...formik.values.clarificationData,
      [field]: {
        isClarificationRequired: true,
        clarificationMessage: message,
      },
    };
    const updatedFormikValues = {
      ...formik.values,
      clarificationData: newClarificationData,
    };
    const savePayload = getClarificationPayload(updatedFormikValues);
    setPayload(savePayload);
    await formik.setFieldValue("clarificationData", newClarificationData);
    // 3. Close dialog
    closeClarificationDialog();
  };

  const handleSubmit = async () => {
    dispatch(setLoader(true));
    const merged = deepMerge(clarificationData, payload);

    try {
      const res = await clarificationStep3University(merged, clarificationId);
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

  const requiredFields = [
    "isSRA",
    "hasRegionalCentre",
    "section2f",
    "isUniversityministry",
    "level",
  ];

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
  const ugcSections = [
    {
      label: "Section 2(f) of the UGC Act",
      name: "section2f",
      showFileAndDate: true,
      statusFieldId: "recognitionStatus",
      docFieldId: "section2f.recognitionDocument",
      dateFieldId: "dateOfRecognition",
    },
    {
      label: "Section 12B of the UGC Act",
      name: "section12B",
      statusFieldId: "section12b.recognitionStatus",
      docFieldId: "section12b.recognitionDocument",
      dateFieldId: "section12b.dateOfRecognition",
      showFileAndDate: true,
    },
    {
      label: "Section 3 of the UGC Act",
      name: "section3",
      showFileAndDate: true,
      statusFieldId: "section3.recognitionStatus",
      docFieldId: "section3.recognitionDocument",
      dateFieldId: "section3.dateOfRecognition",
    },
  ];

  const handleProgrammeChange = async (index, field, value) => {
    const updated = [...formik.values.programmes];

    // For level selection - update selectedLevels state
    if (field === "level") {
      const oldValue = updated[index][field];
      updated[index][field] = value;

      // Manage selectedLevels
      setSelectedLevels((prev) => {
        const filtered = prev.filter((v) => v !== oldValue);
        return [...filtered, value];
      });

      const filteredSRA = sraFirstOption.filter((opt) =>
        values?.sraRecognitions.some((rec) => rec.sraRecognition === opt.value)
      );
      updated[index].SRARecognitionOptions = filteredSRA || [];

      try {
        const [degreeRes] = await Promise.all([getAcdamicDegree(value)]);

        updated[index].degreeOptions =
          degreeRes?.data?.map((deg) => ({
            label: deg.programName,
            value: deg.programId,
          })) || [];
      } catch (err) {
        notify({
          message: ` ${
            err.response.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
        updated[index].degreeOptions = [];
        updated[index].SRARecognitionOptions = [];
      }
    } else {
      updated[index][field] = value;
    }

    // Retain your original discipline expansion logic
    if (field === "numberOfProgrammes" && /^\d+$/.test(value)) {
      const num = parseInt(value, 10);
      const currentDisciplines = updated[index].disciplines || [];
      const newDisciplines = [...currentDisciplines];

      if (currentDisciplines.length < num) {
        for (let i = currentDisciplines.length; i < num; i++) {
          newDisciplines.push({
            degree: "",
            department: "",
            specialization: "",
            sRARecognition: "",
          });
        }
      } else {
        newDisciplines.length = num;
      }

      updated[index].disciplines = newDisciplines;
    }

    formik.setFieldValue("programmes", updated);
  };

  const handleDisciplineChange = (
    programmeIndex,
    disciplineIndex,
    field,
    value
  ) => {
    const updated = [...values.programmes];
    updated[programmeIndex].disciplines[disciplineIndex][field] = value;
    setFieldValue("programmes", updated);
  };

  const getUsedDegrees = (currentProgIndex, currentDiscIndex) => {
    const used = [];
    const disciplines = values.programmes[currentProgIndex]?.disciplines || [];

    disciplines.forEach((disc, dIndex) => {
      if (dIndex !== currentDiscIndex && disc.degree) {
        used.push(disc.degree);
      }
    });

    return used;
  };

  const fetchDropdowns = async () => {
    return Promise.all([
      getsraRecognizationFirstDropdown(),
      getacadamicProgrammeLevel(),
    ]);
  };

  const getStateMiniData = () => {
    getStateMinistry()
      .then((res) => {
        if (res && res?.data?.length > 0) {
          const data = res?.data?.map((ele, idx) => {
            return {
              label: ele?.stateMinistryName,
              value: ele?.stateMinistryId,
            };
          });
          setParentMinistryOption(data);
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err.response.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
      })
      .finally(() => {});
  };

  const getCenterMiniData = () => {
    getCentralMinistry()
      .then((res) => {
        if (res && res?.data?.length > 0) {
          const data = res?.data?.map((ele, idx) => {
            return {
              label: ele?.centralMinistryName,
              value: ele?.centralMinistryId,
            };
          });
          setParentMinistryOption(data);
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err.response.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
      })
      .finally(() => {});
  };

  const getSateOptions = () => {
    fetchAllStates()
      .then((res) => {
        if (res?.data && res?.data?.length > 0) {
          const newData = res?.data?.map((ele) => {
            return {
              ...ele,
              label: ele?.stateName,
              value: ele?.stateId,
            };
          });
          setSateOp(newData);
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
      })
      .finally(() => {});
  };

  const getUniversityOptions = (stateId) => {
    getUniversityByStateId(stateId)
      .then((res) => {
        if (res && res?.data?.length > 0) {
          const newData = res?.data?.map((ele) => {
            return {
              ...ele,
              label: ele?.universityName,
              value: ele?.universityId,
            };
          });
          setUniversityOption(newData);
        }
      })
      .catch((err) => {})
      .finally(() => {});
  };

  useEffect(() => {
    getSateOptions();

    setDropdownLoading(true);

    fetchDropdowns()
      .then(([sraFirstOptionRes, levelOptionRes]) => {
        if (sraFirstOptionRes && sraFirstOptionRes?.data?.length > 0) {
          const newSrsData = sraFirstOptionRes?.data?.map((ele, idx) => {
            return {
              label: ele?.sraName,
              value: ele?.sraId,
            };
          });
          setSraFirstOption(newSrsData);
        }
        if (levelOptionRes && levelOptionRes?.data?.length > 0) {
          const newlvlData = levelOptionRes?.data?.map((ele, idx) => {
            return {
              label: ele?.levelName,
              value: ele?.levelId,
            };
          });
          setLevelOption(newlvlData);
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err.response.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setDropdownLoading(false);
      });
  }, []);

  useEffect(() => {
    if (values?.isUniversitystatecentral === "State") {
      getStateMiniData();
    } else {
      getCenterMiniData();
    }
  }, [values?.isUniversitystatecentral]);
  const isUpload = useSelector((state) => state.unibasic.isUpload);

  const handlePreData = async (data) => {
    await handleAcademicInfoUni(
      formik,
      data,
      getUniversityOptions,
      getAcdamicDegree,
      getsraRecognizationFirstDropdown
    );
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

  const fieldRefs = useRef({});
  // +++ THIS IS THE NEW, CORRECTED CODE +++
  useEffect(() => {
    if (
      !targetField ||
      targetField.sectionKey !== "academicInformation" ||
      !targetField.fieldId
    ) {
      return;
    }

    let refKey;
    const { fieldId, fieldIndex, levelId } = targetField;

    // This logic correctly handles all cases, including nested and simple fields.
    if (levelId !== undefined && fieldIndex !== undefined) {
      refKey = `${fieldId}-${levelId}-${fieldIndex}`;
    } else if (fieldIndex !== undefined) {
      refKey = `${fieldId}-${fieldIndex}`;
    } else {
      // The key is simply the fieldId from the JSON.
      // e.g., 'section2f.recognitionDocument', 'section12b.recognitionStatus'
      refKey = fieldId;
    }

    const targetElement = fieldRefs.current[refKey];

    if (targetElement) {
      console.log("🎯 Found target element for refKey:", refKey, targetElement);
      targetElement.scrollIntoView({ behavior: "smooth", block: "center" });

      // Optional: Highlight the element
      targetElement.style.transition = "background-color 0.5s ease-in-out";
      targetElement.style.backgroundColor = "#fff9c4"; // Light yellow
    } else {
      console.warn("Target element not found for ref key:", refKey);
    }
  }, [targetField, formik.values]); // formik.values is important to re-run when fields render
  // useEffect(() => {
  //   if (
  //     targetField &&
  //     targetField.sectionKey === "academicInformation" &&
  //     targetField.fieldId
  //   ) {
  //     let refKey;

  //     if (targetField.levelId) {
  //       refKey = `${targetField.fieldId}-${targetField.levelId}-${targetField.fieldIndex}`;
  //     } else if (
  //       targetField.fieldIndex !== undefined &&
  //       targetField.fieldIndex !== null
  //     ) {
  //       refKey = `${targetField.fieldId}-${targetField.fieldIndex}`;
  //     } else {
  //       refKey = targetField.fieldId;
  //     }

  //     const targetElement = fieldRefs.current[refKey];

  //     if (targetElement) {
  //       targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
  //       targetElement.style.transition = "background-color 0.5s ease-in-out";
  //       targetElement.style.backgroundColor = "#fff9c4"; // Light yellow
  //     }
  //   }
  // }, [targetField]);

  return (
    <Box>
      <FeildShower
        title="Academic Information"
        answered={answered}
        total={total}
      />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          {/* 3.1 Does the university */}

          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["selectedSra"] = el)}>
              {/* <ClarifiableField
                viewOnly={viewOnly}
                fieldName="isSRA"
                fieldLabel="Does the university offer any programmes recognized by any
                  other Statutory Regulatory Authority (SRA)"
                values={values}
                openClarificationDialog={openClarificationDialog}
              > */}
              <FormControl required>
                <Typography variant="h6">
                  3.1 Does the university offer any programmes recognized by any
                  other Statutory Regulatory Authority (SRA)
                  {requireSpan()}
                </Typography>
                <RadioGroup
                  sx={{ mt: 1, color: "grey" }}
                  row
                  name="isSRA"
                  value={values.isSRA}
                  onChange={handleChange}
                  onBlur={handleBlur}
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
                {touched.isSRA && errors.isSRA && (
                  <Typography color="error" variant="caption">
                    {errors.isSRA}
                  </Typography>
                )}
              </FormControl>
              {/* </ClarifiableField> */}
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
                            SRA Recognition
                            <HelpTooltip title="(Upload SRA's approval document/s for each programme)" />
                          </Typography>
                          <Box
                            ref={(el) =>
                              (fieldRefs.current[`selectedSra-${index}`] = el)
                            }
                          >
                            <ClarifiableField
                              viewOnly={viewOnly}
                              fieldName={`sraRecognitions[${index}].sraRecognition`}
                              fieldLabel="Select"
                              values={values}
                              openClarificationDialog={openClarificationDialog}
                            >
                              <SelectDropdown
                                disabled={clarificationId}
                                fullWidth
                                label={"Select"}
                                name={`sraRecognitions[${index}].sraRecognition`}
                                value={sra?.["sraRecognition"]}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  setFieldValue(
                                    `sraRecognitions[${index}].sraRecognition`,
                                    value
                                  );
                                  const updated = [
                                    ...formik.values.sraRecognitions,
                                  ];
                                  const oldValue =
                                    updated[index]["sraRecognition"];
                                  updated[index]["sraRecognition"] = value;

                                  setSelectedSrs((prev) => {
                                    const filtered = prev.filter(
                                      (v) => v !== oldValue
                                    ); // remove old
                                    return [...filtered, value];
                                  });
                                }}
                                error={
                                  touched?.sraRecognitions?.[index]?.[
                                    "sraRecognition"
                                  ] &&
                                  Boolean(
                                    errors?.sraRecognitions?.[index]?.[
                                      "sraRecognition"
                                    ]
                                  )
                                }
                                helperText={
                                  touched?.sraRecognitions?.[index]?.[
                                    "sraRecognition"
                                  ] &&
                                  errors?.sraRecognitions?.[index]?.[
                                    "sraRecognition"
                                  ]
                                }
                                options={sraFirstOption.filter(
                                  (opt) =>
                                    !selectedSrs.includes(opt.value) ||
                                    opt.value === sra?.["sraRecognition"]
                                )}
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
                                viewOnly={viewOnly}
                                fieldName={`sraRecognitions[${index}].isSRAFile`}
                                fieldLabel="Choose a file"
                                values={values}
                                openClarificationDialog={
                                  openClarificationDialog
                                }
                              >
                                <MuiFileUploadComponent
                                  disabled={clarificationId}
                                  name={`sraRecognitions[${index}].isSRAFile`}
                                  value={sra?.isSRAFile}
                                  onClear={() => {
                                    handleFileClear(
                                      `sraRecognitions[${index}].isSRAFile`
                                    );
                                  }}
                                  acceptedFileTypes={values?.isSRAFileType}
                                  onFileSelect={(file, error) => {
                                    handleFileSelect(
                                      file,
                                      error,
                                      `sraRecognitions[${index}].isSRAFile`
                                    );
                                  }}
                                  onUpload={async (file) => {
                                    const response = await handleUpload(
                                      file,
                                      `sraRecognitions[${index}].isSRAFile`
                                    );
                                    if (response?.success) {
                                      handleUploadSuccess(
                                        response,
                                        `sraRecognitions[${index}].isSRAFile`
                                      );
                                      dispatch(setUploadFileTitle(false));
                                      await formik.setFieldValue(
                                        `sraRecognitions[${index}].isSRAFileId`,
                                        response?.data?.mediaId || ""
                                      );
                                      return response;
                                    }
                                  }}
                                  maxFileSizeMB={values.isSRAFileSize}
                                  fullWidth
                                  fError={
                                    errors?.sraRecognitions?.[index]
                                      ?.isSRAFileId ||
                                    (sra?.isSRAFile &&
                                      !sra?.isSRAFileId &&
                                      `Click the upload icon to upload the PDF.`)
                                  }
                                  onBlur={handleBlur}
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
            <Box ref={(el) => (fieldRefs.current["hasRegionalCentre"] = el)}>
              {/* <ClarifiableField
                viewOnly={viewOnly}
                fieldName="hasRegionalCentre"
                fieldLabel="Does the university have a duly recognized Regional
                Centre/Offshore/off campus/multiple campus/PG Center"
                values={values}
                openClarificationDialog={openClarificationDialog}
              > */}
              <FormControl required>
                <Typography variant="h6">
                  3.2 Does the university have a duly recognized Regional
                  Centre/Offshore/off campus/multiple campus/PG Center
                  {requireSpan()}
                </Typography>

                <RadioGroup
                  row
                  name="hasRegionalCentre"
                  value={values.hasRegionalCentre}
                  onChange={handleChange}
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

                {touched.hasRegionalCentre && errors.hasRegionalCentre && (
                  <Typography color="error" variant="caption">
                    {errors.hasRegionalCentre}
                  </Typography>
                )}
              </FormControl>{" "}
              {/* </ClarifiableField> */}
            </Box>
          </Grid>

          {values.hasRegionalCentre === "yes" &&
            values.campuses.map((campus, index) => (
              <React.Fragment key={index}>
                <Box border={1} p={2} borderRadius={2}>
                  <Grid container spacing={2} rowGap={4}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Typography variant="h6">
                        Name of the Campus/Centre
                      </Typography>
                      <Box
                        ref={(el) =>
                          (fieldRefs.current[`campusName-${index}`] = el)
                        }
                      >
                        <ClarifiableField
                          viewOnly={viewOnly}
                          fieldName={`campuses[${index}].nameofcampus`}
                          fieldLabel="Name of the University"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                        >
                          <TextField
                            disabled={clarificationId}
                            autoComplete="off"
                            fullWidth
                            label="Name of the University"
                            name={`campuses[${index}].nameofcampus`}
                            value={campus.nameofcampus}
                            onChange={handleChange}
                            error={
                              touched?.campuses?.[index]?.nameofcampus &&
                              Boolean(errors?.campuses?.[index]?.nameofcampus)
                            }
                            helperText={
                              touched?.campuses?.[index]?.nameofcampus &&
                              errors?.campuses?.[index]?.nameofcampus
                            }
                            size="medium"
                            sx={textField}
                          />
                        </ClarifiableField>
                      </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                      <Typography variant="h6">
                        Upload UGC/MoE approval letter/provision in the
                        university act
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
                            viewOnly={viewOnly}
                            fieldName={`campuses[${index}].uploadUGC`}
                            fieldLabel="Upload UGC/MoE approval letter/provision in the
                        university act"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <MuiFileUploadComponent
                              disabled={clarificationId}
                              name={`campuses[${index}].uploadUGC`}
                              // value={values?.[`campuses[${index}].uploadUGC`]}
                              value={campus.uploadUGC || null}
                              onClear={() => {
                                handleFileClear(`campuses[${index}].uploadUGC`);
                              }}
                              acceptedFileTypes=".pdf"
                              onFileSelect={(file, error) => {
                                handleFileSelect(
                                  file,
                                  error,
                                  `campuses[${index}].uploadUGC`
                                );
                                if (file != null) {
                                  dispatch(setUploadFileTitle(true));
                                }
                              }}
                              onUpload={async (file) => {
                                const response = await handleUpload(
                                  file,
                                  `campuses[${index}].uploadUGC`
                                );
                                if (response?.success) {
                                  handleUploadSuccess(
                                    response,
                                    `campuses[${index}].uploadUGC`
                                  );
                                  dispatch(setUploadFileTitle(false));
                                  await formik.setFieldValue(
                                    `campuses[${index}].uploadUGCFileId`,
                                    response?.data?.mediaId || ""
                                  );
                                  dispatch(setUploadFileTitle(false));
                                  return response;
                                }
                              }}
                              maxFileSizeMB={values.uploadUGCFileSize}
                              fullWidth
                              fError={
                                errors?.campuses?.[index]?.uploadUGCFileId ||
                                (campus?.uploadUGC &&
                                  !campus?.uploadUGCFileId &&
                                  `Click the upload icon to upload the PDF.`)
                              }
                              onBlur={handleBlur}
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
                          viewOnly={viewOnly}
                          fieldName={`campuses[${index}].country`}
                          fieldLabel="country"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                        >
                          <FormControl component="fieldset">
                            <RadioGroup
                              sx={{ color: "grey" }}
                              row
                              name={`campuses[${index}].country`}
                              value={campus.country}
                              onChange={handleChange}
                            >
                              <Typography
                                variant="h6"
                                mt={0.5}
                                fontWeight={500}
                                color="black"
                                px={1}
                              >
                                Country
                              </Typography>
                              <FormControlLabel
                                disabled={clarificationId}
                                value="yes"
                                control={<Radio sx={{ color: "grey" }} />}
                                label="India"
                              />
                              <FormControlLabel
                                disabled={clarificationId}
                                value="no"
                                control={<Radio sx={{ color: "grey" }} />}
                                label="Other"
                              />
                            </RadioGroup>
                          </FormControl>
                        </ClarifiableField>
                      </Box>
                      <Box
                        ref={(el) => (fieldRefs.current[`state-${index}`] = el)}
                      >
                        <ClarifiableField
                          viewOnly={viewOnly}
                          fieldName={`campuses[${index}].state`}
                          fieldLabel="Select"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                        >
                          {campus.country === "yes" ? (
                            <SelectDropdown
                              disabled={clarificationId}
                              fullWidth
                              label="Select"
                              name={`campuses[${index}].state`}
                              value={campus.state}
                              onChange={handleChange}
                              error={
                                touched?.campuses?.[index]?.state &&
                                Boolean(errors?.campuses?.[index]?.state)
                              }
                              helperText={
                                touched?.campuses?.[index]?.state &&
                                errors?.campuses?.[index]?.state
                              }
                              options={sateOp}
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
                              onChange={handleChange}
                              error={
                                touched?.campuses?.[index]?.state &&
                                Boolean(errors?.campuses?.[index]?.state)
                              }
                              helperText={
                                touched?.campuses?.[index]?.state &&
                                errors?.campuses?.[index]?.state
                              }
                              sx={textField}
                            />
                          )}
                        </ClarifiableField>
                      </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }} mt={1.5}>
                      <Typography variant="h6">Address</Typography>
                      <Box
                        ref={(el) =>
                          (fieldRefs.current[`address-${index}`] = el)
                        }
                      >
                        <ClarifiableField
                          viewOnly={viewOnly}
                          fieldName={`campuses[${index}].address`}
                          fieldLabel="Address"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                        >
                          <TextField
                            disabled={clarificationId}
                            autoComplete="off"
                            fullWidth
                            label="Address"
                            name={`campuses[${index}].address`}
                            value={campus.address}
                            onChange={handleChange}
                            error={
                              touched?.campuses?.[index]?.address &&
                              Boolean(errors?.campuses?.[index]?.address)
                            }
                            helperText={
                              touched?.campuses?.[index]?.address &&
                              errors?.campuses?.[index]?.address
                            }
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
              3.3 Recognition Details
              {requireSpan()}
            </Typography>
          </Grid>
          {ugcSections.map((section) => {
            const dateKey = `${section.name}Date`;
            return (
              <Grid size={{ xs: 12, md: 4 }} key={section.name}>
                <Box
                  ref={(el) => (fieldRefs.current[section.statusFieldId] = el)}
                >
                  {/* <ClarifiableField
                    viewOnly={viewOnly}
                    fieldName={section.name}
                    fieldLabel={section.label}
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                  > */}
                  <FormControl component="fieldset">
                    <Typography variant="h6" mb={1}>
                      {section.label}
                    </Typography>

                    <RadioGroup
                      row
                      name={section.name}
                      value={values[section.name]}
                      onChange={handleChange}
                      sx={{ color: "grey" }}
                    >
                      {["Yes", "No", "Not Applicable"].map((option) => (
                        <FormControlLabel
                          disabled={clarificationId}
                          key={option}
                          value={option}
                          control={<Radio sx={{ color: "grey" }} />}
                          label={
                            option === "notapplicable"
                              ? "Not applicable"
                              : option.charAt(0).toUpperCase() + option.slice(1)
                          }
                        />
                      ))}
                    </RadioGroup>

                    {touched[section.name] && errors[section.name] && (
                      <Typography color="error" variant="caption">
                        {errors[section.name]}
                      </Typography>
                    )}
                  </FormControl>
                  {/* </ClarifiableField> */}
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
                        viewOnly={viewOnly}
                        fieldName={`${section.name}File`}
                        fieldLabel={section.label}
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        <MuiFileUploadComponent
                          disabled={clarificationId}
                          name={`${section.name}File`}
                          value={values?.[`${section.name}File`]}
                          onClear={() => {
                            handleFileClear(`${section.name}File`);
                          }}
                          acceptedFileTypes=".pdf"
                          onFileSelect={(file, error) => {
                            handleFileSelect(
                              file,
                              error,
                              `${section.name}File`
                            );
                          }}
                          onUpload={async (file) => {
                            const response = await handleUpload(
                              file,
                              `${section.name}File`
                            );
                            if (response?.success) {
                              handleUploadSuccess(response, `${section.name}`);
                              await formik.setFieldValue(
                                `${section.name}FileId`,
                                response?.data?.mediaId || ""
                              );
                              return response;
                            }
                          }}
                          maxFileSizeMB={values.uploadUGCFileSize}
                          fullWidth
                          fError={
                            errors?.[`${section.name}FileId`] ||
                            errors?.[`${section.name}`] ||
                            (values?.[`${section.name}`] &&
                              !values?.[`${section.name}FileId`] &&
                              `Click the upload icon to upload the PDF.`)
                          }
                          onBlur={handleBlur}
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
                        viewOnly={viewOnly}
                        fieldName={dateKey}
                        fieldLabel={`Select date for ${section.label}`}
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        <DatePicker
                          disabled={clarificationId}
                          fullWidth
                          views={["year", "month", "day"]}
                          label="Select date (DD-MM-YYYY)"
                          name={dateKey}
                          value={
                            values?.[dateKey] ? dayjs(values?.[dateKey]) : null
                          }
                          onChange={(value) => {
                            formik.setFieldValue(
                              dateKey,
                              value ? dayjs(value).format("YYYY-MM-DD") : null
                            );
                          }}
                          onBlur={() => formik.setFieldTouched(dateKey, true)}
                          minDate={dayjs(minYear)}
                          maxDate={dayjs(maxDate)}
                          slotProps={{
                            textField: {
                              required: true,

                              helperText:
                                formik.touched?.[dateKey] &&
                                formik.errors?.[dateKey]
                                  ? formik.errors[dateKey]
                                  : " ",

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
              3.4 Is the university direct under the purview of the parent
              Ministry/Authority?
              {requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["isUniversityministry"] = el)}>
              {/* <ClarifiableField
                viewOnly={viewOnly}
                fieldName="isUniversityministry"
                fieldLabel="Is the university direct under the purview of the parent
              Ministry/Authority?"
                values={values}
                openClarificationDialog={openClarificationDialog}
              > */}
              <FormControl component="fieldset">
                <RadioGroup
                  sx={{ color: "grey" }}
                  row
                  name="isUniversityministry"
                  value={values.isUniversityministry}
                  onChange={(e) => {
                    handleChange(e);
                    if (
                      e.target.name === "isUniversityministry" &&
                      e.target.value === "no"
                    ) {
                      setFieldValue("isUniversitystatecentral", "");
                      setFieldValue("nameofministry", "");
                      setFieldValue("isministryFile", null);
                    }
                  }}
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
                {touched.isUniversityministry &&
                  errors.isUniversityministry && (
                    <Typography color="error" variant="caption">
                      {errors.isUniversityministry}
                    </Typography>
                  )}
              </FormControl>
              {/* </ClarifiableField> */}
            </Box>
          </Grid>

          {values.isUniversityministry === "yes" && (
            <Grid size={12}>
              <Box ref={(el) => (fieldRefs.current["jurisdictionType"] = el)}>
                <ClarifiableField
                  viewOnly={viewOnly}
                  fieldName="isUniversitystatecentral"
                  fieldLabel="is university state central"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                >
                  <FormControl component="fieldset">
                    <RadioGroup
                      sx={{ color: "grey" }}
                      row
                      name="isUniversitystatecentral"
                      value={values.isUniversitystatecentral}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      <FormControlLabel
                        disabled={clarificationId}
                        value="State"
                        control={<Radio sx={{ color: "grey" }} />}
                        label="State"
                      />
                      <FormControlLabel
                        disabled={clarificationId}
                        value="Central"
                        control={<Radio sx={{ color: "grey" }} />}
                        label="Central"
                      />
                    </RadioGroup>
                    {touched.isUniversitystatecentral &&
                      errors.isUniversitystatecentral && (
                        <Typography color="error" variant="caption">
                          {errors.isUniversitystatecentral}
                        </Typography>
                      )}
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
                    viewOnly={viewOnly}
                    fieldName="nameofministry"
                    fieldLabel="Select"
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                  >
                    <SelectDropdown
                      disabled={clarificationId}
                      fullWidth
                      label="Select"
                      name="nameofministry"
                      value={values.nameofministry}
                      onChange={handleChange}
                      error={
                        touched.nameofministry && Boolean(errors.nameofministry)
                      }
                      helperText={
                        touched.nameofministry && errors.nameofministry
                      }
                      sx={styeleTextDropdwon}
                      options={parentMinistryOption}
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
                      viewOnly={viewOnly}
                      fieldName="isministryFile"
                      fieldLabel="Upload proof of establishment"
                      values={values}
                      openClarificationDialog={openClarificationDialog}
                    >
                      <MuiFileUploadComponent
                        disabled={clarificationId}
                        name="isministryFile"
                        value={values?.isministryFile}
                        onClear={() => {
                          handleFileClear(`isministryFile`);
                        }}
                        acceptedFileTypes=".pdf"
                        onFileSelect={(file, error) =>
                          handleFileSelect(file, error, "isministryFile")
                        }
                        onUpload={async (file) => {
                          const response = await handleUpload(
                            file,
                            "isministryFile"
                          );
                          if (response?.success) {
                            handleUploadSuccess(response, "isministry");
                            return response;
                          }
                        }}
                        maxFileSizeMB={values.isministryFileSize}
                        fullWidth
                        fError={
                          errors?.isministryFileId ||
                          (formik.values?.isministryFile &&
                            !formik.values?.isministryFileId &&
                            `Click the upload icon to upload the PDF.`)
                        }
                        onBlur={handleBlur}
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
              3.5 Programme Details?
              {requireSpan()}
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ p: 1 }}>
              <Typography variant="subtitle1" pb={2}>
                Number of programmes (level-wise).
              </Typography>

              {values.programmes.map((prog, pIndex) => (
                <Box key={`programme-${pIndex}`}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid size={5}>
                      <Typography variant="subtitle1">Level</Typography>
                      <Box
                        ref={(el) =>
                          (fieldRefs.current[`level-${pIndex}`] = el)
                        }
                      >
                        <ClarifiableField
                          viewOnly={viewOnly}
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
                            value={prog.level}
                            onChange={(e) => {
                              handleProgrammeChange(
                                pIndex,
                                "level",
                                e.target.value
                              );
                            }}
                            onBlur={handleBlur}
                            error={
                              Boolean(errors?.programmes?.[pIndex]?.level) &&
                              Boolean(touched?.programmes?.[pIndex]?.level)
                            }
                            helperText={
                              touched?.programmes?.[pIndex]?.level &&
                              errors?.programmes?.[pIndex]?.level
                            }
                            options={levelOption.filter(
                              (opt) =>
                                !selectedLevels.includes(opt.value) ||
                                opt.value === prog.level
                            )}
                            sx={styeleTextDropdwon}
                          />
                        </ClarifiableField>
                      </Box>
                    </Grid>

                    <Grid size={5}>
                      <Typography variant="subtitle1">
                        No. of Programmes
                      </Typography>
                      <Box
                        ref={(el) =>
                          (fieldRefs.current[`numberOfPrograms-${pIndex}`] = el)
                        }
                      >
                        <ClarifiableField
                          viewOnly={viewOnly}
                          fieldName={`programmes[${pIndex}].numberOfProgrammes`}
                          fieldLabel="No. of Programmes"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                        >
                          <TextField
                            disabled={clarificationId}
                            autoComplete="off"
                            fullWidth
                            name={`programmes[${pIndex}].numberOfProgrammes`}
                            value={prog.numberOfProgrammes}
                            onChange={(e) =>
                              handleProgrammeChange(
                                pIndex,
                                "numberOfProgrammes",
                                e.target.value
                              )
                            }
                            onBlur={handleBlur}
                            error={
                              Boolean(
                                errors?.programmes?.[pIndex]?.numberOfProgrammes
                              ) &&
                              Boolean(
                                touched?.programmes?.[pIndex]
                                  ?.numberOfProgrammes
                              )
                            }
                            helperText={
                              touched?.programmes?.[pIndex]
                                ?.numberOfProgrammes &&
                              errors?.programmes?.[pIndex]?.numberOfProgrammes
                            }
                            sx={textField}
                          />
                        </ClarifiableField>
                      </Box>
                    </Grid>

                    {/* Discipline Section */}

                    <Grid size={12}>
                      <Box>
                        {prog.disciplines.map((d, dIndex) => (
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
                                  List of programmes {dIndex + 1}
                                </Typography>
                              </Grid>
                              {/* Degree (Select) */}
                              <Grid size={{ xs: 12, md: 6, xl: 4 }}>
                                <Typography variant="subtitle1">
                                  Degree
                                </Typography>
                                <Box
                                  ref={(el) =>
                                    (fieldRefs.current[
                                      `degreeName-${prog.level}-${dIndex}`
                                    ] = el)
                                  }
                                >
                                  <ClarifiableField
                                    viewOnly={viewOnly}
                                    fieldName={`programmes[${pIndex}].disciplines[${dIndex}].degree`}
                                    fieldLabel="Degree"
                                    values={values}
                                    openClarificationDialog={
                                      openClarificationDialog
                                    }
                                  >
                                    {" "}
                                    <SelectDropdown
                                      disabled={clarificationId}
                                      autoComplete="off"
                                      fullWidth
                                      name={`programmes[${pIndex}].disciplines[${dIndex}].degree`}
                                      value={d.degree}
                                      onChange={(e) =>
                                        handleDisciplineChange(
                                          pIndex,
                                          dIndex,
                                          "degree",
                                          e.target.value
                                        )
                                      }
                                      onBlur={handleBlur}
                                      error={
                                        Boolean(
                                          errors?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.degree
                                        ) &&
                                        Boolean(
                                          touched?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.degree
                                        )
                                      }
                                      helperText={
                                        touched?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.degree &&
                                        errors?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.degree
                                      }
                                      options={(
                                        values.programmes[pIndex]
                                          .degreeOptions || []
                                      ).filter(
                                        (degOpt) =>
                                          !getUsedDegrees(
                                            pIndex,
                                            dIndex
                                          ).includes(degOpt.value) ||
                                          degOpt.value === d.degree
                                      )}
                                      sx={styeleTextDropdwon}
                                    />
                                  </ClarifiableField>
                                </Box>
                              </Grid>
                              <Grid size={{ xs: 12, md: 6, xl: 4 }}>
                                <Typography variant="subtitle1">
                                  Specialization
                                </Typography>
                                <Box
                                  ref={(el) =>
                                    (fieldRefs.current[
                                      `specializationName-${prog.level}-${dIndex}`
                                    ] = el)
                                  }
                                >
                                  <ClarifiableField
                                    viewOnly={viewOnly}
                                    fieldName={`programmes[${pIndex}].disciplines[${dIndex}].specialization`}
                                    fieldLabel="Specialization"
                                    values={values}
                                    openClarificationDialog={
                                      openClarificationDialog
                                    }
                                  >
                                    <TextField
                                      disabled={clarificationId}
                                      fullWidth
                                      name={`programmes[${pIndex}].disciplines[${dIndex}].specialization`}
                                      value={d.specialization}
                                      onChange={(e) =>
                                        handleDisciplineChange(
                                          pIndex,
                                          dIndex,
                                          "specialization",
                                          e.target.value
                                        )
                                      }
                                      onBlur={handleBlur}
                                      error={
                                        Boolean(
                                          errors?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]
                                            ?.specialization
                                        ) &&
                                        Boolean(
                                          touched?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]
                                            ?.specialization
                                        )
                                      }
                                      helperText={
                                        touched?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.specialization &&
                                        errors?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.specialization
                                      }
                                      sx={textField}
                                    />
                                  </ClarifiableField>
                                </Box>
                              </Grid>

                              {/* Department (Text) */}
                              <Grid size={{ xs: 12, md: 6, xl: 4 }}>
                                <Typography variant="subtitle1">
                                  Department
                                </Typography>
                                <Box
                                  ref={(el) =>
                                    (fieldRefs.current[
                                      `departmentName-${prog.level}-${dIndex}`
                                    ] = el)
                                  }
                                >
                                  <ClarifiableField
                                    viewOnly={viewOnly}
                                    fieldName={`programmes[${pIndex}].disciplines[${dIndex}].department`}
                                    fieldLabel="Department"
                                    values={values}
                                    openClarificationDialog={
                                      openClarificationDialog
                                    }
                                  >
                                    <TextField
                                      disabled={clarificationId}
                                      fullWidth
                                      name={`programmes[${pIndex}].disciplines[${dIndex}].department`}
                                      value={d.department}
                                      onChange={(e) =>
                                        handleDisciplineChange(
                                          pIndex,
                                          dIndex,
                                          "department",
                                          e.target.value
                                        )
                                      }
                                      onBlur={handleBlur}
                                      error={
                                        Boolean(
                                          errors?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.department
                                        ) &&
                                        Boolean(
                                          touched?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.department
                                        )
                                      }
                                      helperText={
                                        touched?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.department &&
                                        errors?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.department
                                      }
                                      sx={textField}
                                    />
                                  </ClarifiableField>
                                </Box>
                              </Grid>
                              <Grid size={{ xs: 12, md: 6, xl: 4 }}>
                                <Typography variant="subtitle1">
                                  SRA Recognition
                                </Typography>
                                <Box
                                  ref={(el) =>
                                    (fieldRefs.current[
                                      `sraRecognitionStatus-${prog.level}-${dIndex}`
                                    ] = el)
                                  }
                                >
                                  <ClarifiableField
                                    viewOnly={viewOnly}
                                    fieldName={`programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`}
                                    fieldLabel=" SRA Recognition"
                                    values={values}
                                    openClarificationDialog={
                                      openClarificationDialog
                                    }
                                  >
                                    <SelectDropdown
                                      disabled={clarificationId}
                                      fullWidth
                                      name={`programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`}
                                      value={d.sRARecognition}
                                      onChange={(e) =>
                                        handleDisciplineChange(
                                          pIndex,
                                          dIndex,
                                          "sRARecognition",
                                          e.target.value
                                        )
                                      }
                                      onBlur={handleBlur}
                                      error={
                                        Boolean(
                                          errors?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]
                                            ?.sRARecognition
                                        ) &&
                                        Boolean(
                                          touched?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]
                                            ?.sRARecognition
                                        )
                                      }
                                      helperText={
                                        touched?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.sRARecognition &&
                                        errors?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.sRARecognition
                                      }
                                      options={
                                        values.isSRA === "no"
                                          ? [
                                              {
                                                label: "Not Applicable",
                                                value: "NA",
                                              },
                                            ]
                                          : values.programmes[pIndex]
                                              .SRARecognitionOptions || []
                                      }
                                      sx={styeleTextDropdwon}
                                    />
                                  </ClarifiableField>
                                </Box>
                              </Grid>
                            </Grid>
                          </Box>
                        ))}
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
