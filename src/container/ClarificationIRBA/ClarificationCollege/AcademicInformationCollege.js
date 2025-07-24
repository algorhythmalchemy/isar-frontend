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
import {
  fallbackSchema,
  maxDate,
  maxYear,
  minYear,
} from "../validationSchemas";
import {
  clarificationStep3College,
  fetchAllStates,
  getacadamicProgrammeLevel,
  getAcdamicDegree,
  getCollegeByDisciplines,
  getsraRecognizationFirstDropdown,
  getStatusOfAllitation,
  getUniversityByStateId,
  universityFetchAll,
} from "@/lib/axiosApiServices";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { handleAcademicInfo } from "../formikHelpers";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";
import ClarifiableField from "@/components/Clarification/ClarifiableField";
import {
  buildClarificationData,
  useClarificationMapperForAcadamicClg,
} from "@/components/Clarification/clarificationMapperForAcadamicCollege";
import { setLoader } from "@/store/uiHelperSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import { deepMerge } from "@/components/Clarification/clarificationConstants";

export default function AcademicInformationCollege({
  previewData,
  clarificationData,
  handlePreClarificationAll,
  onUnsavedChanges,
  targetField,
}) {
  const { clarificationId, viewOnly } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  const theme = useTheme();
  const [sraFirstOption, setSraFirstOption] = useState([]);
  const [levelOption, setLevelOption] = useState([]);
  const [degreeOption, setDegreOption] = useState([]);
  const [sateOp, setSateOp] = useState([]);
  const [sraLevelOption, setSraLevelOption] = useState([]);
  const [collegeByDisciplines, setCollegeByDisciplines] = useState([]);
  const [statusOfAffilation, setStatusOfAffilation] = useState([]);
  const [universityAllData, setUniversityAllData] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedSrs, setSelectedSrs] = useState([]);
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const LevelOptionsMap = {
    degree: degreeOption,
    SRARecognition: sraLevelOption,
  };
  const [clarificationDialog, setClarificationDialog] = useState({
    open: false,
    fieldName: "",
    label: "",
    message: "",
  });
  const [payload, setPayload] = useState(null);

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
      // Inform the parent if there is a payload ready to be saved.
      onUnsavedChanges(payload !== null);
    }
  }, [payload, onUnsavedChanges]);

  const clarificationFieldPathMap = {
    // 3.1 Type of College
    typeOfCollege: "collegeAffiliationDetails.collegeType",
    typeOfCollegeFile:
      "collegeAffiliationDetails.universityAffiliationDocument",

    // 3.2 SRA Compliance (Dynamic Array with one index)
    "sraRecognitions.sraRecognition":
      "sraCompliance.recognizedPrograms[INDEX_1].selectedSra",
    "sraRecognitions.isSRAFile":
      "sraCompliance.recognizedPrograms[INDEX_1].recognitionDocument",

    // 3.3 Affiliating Universities (Dynamic Array with one index)
    "affiliations.state": "affiliatingUniversities[INDEX_1].state",
    "affiliations.university":
      "affiliatingUniversities[INDEX_1].universityName",
    "affiliations.file":
      "affiliatingUniversities[INDEX_1].affiliationLetterDocument",

    // 3.4 Specific Type of College
    specTypeOfCollege: "collegeAffiliationDetails.collegeDiscipline",

    // 3.5 UGC Recognition
    section2f: "ugcRecognitionDetails.section2f.status",
    section2fFile: "ugcRecognitionDetails.section2f.recognitionDocument",
    section2fDate: "ugcRecognitionDetails.section2f.dateOfRecognition",
    section12B: "ugcRecognitionDetails.section12b.status",
    section12BFile: "ugcRecognitionDetails.section12b.recognitionDocument",
    section12BDate: "ugcRecognitionDetails.section12b.dateOfRecognition",

    // --- PROGRAMME DETAILS ---

    "programmes.level":
      "academicProgramDetails.totalProgramsByLevel[INDEX_1].level",
    "programmes.numberOfProgrammes":
      "academicProgramDetails.totalProgramsByLevel[INDEX_1].numberOfPrograms",

    // 3.6b Programme Disciplines (Two-level dynamic array with dynamic object key)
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

    if (!field || !message?.trim()) return;

    const newClarificationData = {
      ...formik.values.clarificationData,
      [field]: {
        isClarificationRequired: true,
        clarificationMessage: message,
      },
    };

    // Update formik's state so the UI reflects the change
    await formik.setFieldValue("clarificationData", newClarificationData);

    const savePayload = getClarificationPayload(
      newClarificationData,
      formik.values
    );

    setPayload(savePayload);

    closeClarificationDialog();
  };

  const handleSubmit = async () => {
    dispatch(setLoader(true));
    const merged = deepMerge(clarificationData, payload);

    try {
      const res = await clarificationStep3College(merged, clarificationId);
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
    "typeOfCollege",
    "isSRA",
    "specTypeOfCollege",
    "section2f",
    "section12B",
    "level",
  ];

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
    validationSchema: fallbackSchema,
    onSubmit: (values) => {},
  });
  const { values, errors, touched, handleChange, handleBlur, setFieldValue } =
    formik;
  const requireSpan = () => {
    return <span style={{ color: `${theme.palette?.error.main}` }}>*</span>;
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
      fileRefId: "recognitionDocument_0", // Using an index to make it unique
      dateRefId: "dateOfRecognition_0",
      showFileAndDate: true,
    },
    {
      label: "Section 12B of the UGC Act",
      name: "section12B",
      fileRefId: "recognitionDocument_1",
      dateRefId: "dateOfRecognition_1",
      showFileAndDate: true,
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
        const [degreeRes, sraRes] = await Promise.all([
          getAcdamicDegree(value),
        ]);

        updated[index].degreeOptions =
          degreeRes?.data?.map((deg) => ({
            label: deg.programName,
            value: deg.programId,
          })) || [];
      } catch (err) {
        updated[index].degreeOptions = [];
        updated[index].SRARecognitionOptions = [];
      }
    } else {
      updated[index][field] = value;
    }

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
            universityAffiliated: "",
            statusOfAffilation: "",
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
    const updated = [...formik.values.programmes];
    updated[programmeIndex].disciplines[disciplineIndex][field] = value;
    formik.setFieldValue("programmes", updated);
  };

  const fetchDropdowns = async () => {
    return Promise.all([
      getsraRecognizationFirstDropdown(),
      getacadamicProgrammeLevel(),
      getCollegeByDisciplines(),
      getStatusOfAllitation(),
      universityFetchAll(),
    ]);
  };
  useEffect(() => {
    setDropdownLoading(true);

    fetchDropdowns()
      .then(
        ([
          sraFirstOptionRes,
          levelOptionRes,
          collegeBydiscRes,
          statusOfAlliation,
          universityAllRes,
        ]) => {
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
          if (collegeBydiscRes && collegeBydiscRes?.data?.length > 0) {
            const newCollegeBydiscRes = collegeBydiscRes?.data?.map(
              (ele, idx) => {
                return {
                  label: ele?.disciplineName,
                  value: ele?.disciplineId,
                };
              }
            );

            setCollegeByDisciplines(newCollegeBydiscRes);
          }
          if (statusOfAlliation && statusOfAlliation?.data?.length > 0) {
            const newStatusOfAlliationRes = statusOfAlliation?.data?.map(
              (ele, idx) => {
                return {
                  label: ele?.affiliationStatusName,
                  value: ele?.affiliationStatusId,
                };
              }
            );
            setStatusOfAffilation(newStatusOfAlliationRes);
          }

          if (universityAllRes && universityAllRes?.data?.length > 0) {
            const newUniversityAllRes = universityAllRes?.data?.map(
              (ele, idx) => {
                return {
                  label: ele?.universityName,
                  value: ele?.universityId,
                };
              }
            );
            setUniversityAllData(newUniversityAllRes);
          }
        }
      )
      .catch((error) => {})
      .finally(() => {
        setDropdownLoading(false);
      });
  }, []);

  const getUniversityOptions = (stateId, index) => {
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
          formik.setFieldValue(
            `affiliations[${index}].universityOption`,
            newData
          );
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
  const handleChangeState = (e, index) => {
    const { value } = e.target;
    setFieldValue(`affiliations[${index}].state`, value);
    if (value) {
      getUniversityOptions(value, index);
    } else {
      setFieldValue(`affiliations[${index}].university`, "");
    }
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
      .catch((err) => {})
      .finally(() => {});
  };

  useEffect(() => {
    getSateOptions();
  }, []);

  const handlePreData = async (data) => {
    await handleAcademicInfo(
      formik,
      data,
      getUniversityOptions,
      getAcdamicDegree,
      getsraRecognizationFirstDropdown
    );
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

  const handleUpload = async (file, fieldName, instituteDetails) => {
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
      showSnackbar(
        error?.response?.data?.message ||
          (error?.response?.status === 401
            ? "Unauthorized. Please log in again."
            : error?.message || "File upload failed."),
        "error"
      );

      return {
        success: false,
      };
    }
  };

  const fieldRefs = useRef({});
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

    if (fieldId.startsWith("section2f.")) {
      if (fieldId.endsWith("recognitionDocument")) {
        refKey = "recognitionDocument_0";
      } else if (fieldId.endsWith("dateOfRecognition")) {
        refKey = "dateOfRecognition_0";
      }
    } else if (fieldId.startsWith("section12b.")) {
      if (fieldId.endsWith("recognitionDocument")) {
        refKey = "recognitionDocument_1";
      } else if (fieldId.endsWith("dateOfRecognition")) {
        refKey = "dateOfRecognition_1";
      }
    } else if (fieldId === "dateOfRecognition" && fieldIndex === undefined) {
      refKey = "dateOfRecognition_0";
    } else if (levelId !== undefined && fieldIndex !== undefined) {
      refKey = `${fieldId}-${levelId}-${fieldIndex}`;
    } else if (fieldIndex !== undefined) {
      refKey = `${fieldId}-${fieldIndex}`;
    } else {
      refKey = fieldId;
    }

    const targetElement = fieldRefs.current[refKey];

    if (targetElement) {
      console.log("🎯 Found target element for refKey:", refKey, targetElement);
      targetElement.scrollIntoView({ behavior: "smooth", block: "center" });

      targetElement.style.transition = "background-color 0.5s ease-in-out";
      targetElement.style.backgroundColor = "#fff9c4";
    } else {
      console.warn(
        "Target element not found for ref key:",
        refKey,
        "Will re-attempt on next render."
      );
    }
  }, [targetField, formik.values]);
  // useEffect(() => {
  //   if (
  //     !targetField ||
  //     targetField.sectionKey !== "academicInformation" ||
  //     !targetField.fieldId
  //   ) {
  //     return;
  //   }

  //   let refKey;
  //   const { fieldId, fieldIndex, levelId } = targetField;

  //   if (levelId !== undefined && fieldIndex !== undefined) {
  //     refKey = `${fieldId}-${levelId}-${fieldIndex}`;
  //   } else if (fieldIndex !== undefined) {
  //     refKey = `${fieldId}-${fieldIndex}`;
  //   } else {
  //     if (
  //       fieldId === "recognitionDocument" ||
  //       fieldId === "dateOfRecognition"
  //     ) {
  //       refKey = `${fieldId}_${fieldIndex || 0}`;
  //     } else {
  //       refKey = fieldId;
  //     }
  //   }

  //   const targetElement = fieldRefs.current[refKey];

  //   if (targetElement) {
  //     targetElement.scrollIntoView({ behavior: "smooth", block: "center" });

  //     const originalColor = targetElement.style.backgroundColor;
  //     targetElement.style.transition = "background-color 0.5s ease-in-out";
  //     targetElement.style.backgroundColor = "#fff9c4";
  //   } else {
  //     console.warn(
  //       "Target element not found for ref key:",
  //       refKey,
  //       "Will re-attempt on next render."
  //     );
  //   }
  // }, [targetField, formik.values]);

  return (
    <Box>
      <FeildShower
        title="Academic Information"
        answered={answered}
        total={total}
      />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6">
              3.1 Type of College{requireSpan()}
            </Typography>
            <Box ref={(el) => (fieldRefs.current["collegeType"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="typeOfCollege"
                fieldLabel="Type of College"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <FormControl component="fieldset">
                  <RadioGroup
                    sx={{ mt: 1, color: "grey" }}
                    row
                    name="typeOfCollege"
                    value={values.typeOfCollege}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <FormControlLabel
                      disabled={clarificationId}
                      value="Affiliated College"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="Affiliated College"
                    />
                    <FormControlLabel
                      disabled={clarificationId}
                      value="Autonomous College"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="Autonomous College"
                    />
                    <FormControlLabel
                      disabled={clarificationId}
                      value="Stand-alone Institution"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="Stand-alone Institution"
                    />
                  </RadioGroup>
                  {touched?.typeOfCollege && errors?.typeOfCollege && (
                    <Typography color="error">
                      {errors?.typeOfCollege}
                    </Typography>
                  )}
                </FormControl>
              </ClarifiableField>
            </Box>
            <Box
              ref={(el) =>
                (fieldRefs.current["universityAffiliationDocument"] = el)
              }
            >
              <ClarifiableField
                viewOnly={viewOnly}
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
                      onClear={() => {
                        handleFileClear("typeOfCollegeFile");
                      }}
                      acceptedFileTypes=".pdf"
                      onFileSelect={(file, error) => {
                        handleFileSelect(file, error, "typeOfCollegeFile");
                        if (file != null) {
                          dispatch(setUploadFileTitle(true));
                        }
                      }}
                      onUpload={async (file) => {
                        const response = await handleUpload(
                          file,
                          "typeOfCollegeFile"
                        );
                        if (response?.success) {
                          handleUploadSuccess(response, "typeOfCollege");
                          return response;
                        }
                      }}
                      maxFileSizeMB={values.typeOfCollegeFile || 10}
                      fullWidth
                      fError={errors?.typeOfCollegeFileId}
                      onBlur={handleBlur}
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
              3.2 Do the college offer any programmes recognized by Statutory
              Regulatory Authority (SRA)? (Mandatory for stand-alone / optional
              for others){requireSpan()}
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box ref={(el) => (fieldRefs.current["selectedSra"] = el)}>
              {/* <ClarifiableField
                 viewOnly={viewOnly}
                 fieldName="isSRA"
                 fieldLabel="college offer any programmes recognized by Statutory
               Regulatory Authority (SRA)"
                 values={values}
                 openClarificationDialog={openClarificationDialog}
               > */}
              <FormControl component="fieldset">
                <RadioGroup
                  sx={{ mt: 1, color: "grey" }}
                  row
                  name="isSRA"
                  value={values.isSRA}
                  onChange={handleChange}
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
                              fieldLabel=" SRA Recognition"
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
                                    updated[index]["sraRecognition"]; // previous srs vale
                                  updated[index]["sraRecognition"] = value;

                                  setSelectedSrs((prev) => {
                                    const filtered = prev.filter(
                                      (v) => v !== oldValue
                                    ); // remove old
                                    return [...filtered, value]; // add new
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
                            ref={(el) =>
                              (fieldRefs.current[
                                `recognitionDocument-${index}`
                              ] = el)
                            }
                          >
                            <ClarifiableField
                              viewOnly={viewOnly}
                              fieldName={`sraRecognitions[${index}].isSRAFile`}
                              fieldLabel="SRA Recognition Document"
                              values={values}
                              openClarificationDialog={openClarificationDialog}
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
                                    if (file != null) {
                                      dispatch(setUploadFileTitle(true));
                                    }
                                  }}
                                  onUpload={async (file) => {
                                    const response = await handleUpload(
                                      file,
                                      `sraRecognitions[${index}].isSRAFile`
                                    );
                                    if (response?.success) {
                                      handleUploadSuccess(
                                        response,
                                        `sraRecognitions[${index}].isSRA`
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
                                      ?.isSRAFileId
                                  }
                                  onBlur={handleBlur}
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
          {/* Name of the affiliating University */}
          {values?.typeOfCollege !== "Stand-alone Institution" && (
            <Grid item xs={12}>
              <Box>
                <Typography variant="h6">
                  3.3 Name of the affiliating University(ies) and the state(s)
                  in which the University(ies) is located (Not applicable to
                  Stand-alone Institutions)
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
                        <Typography variant="h6">State</Typography>
                        {/* CORRECTED: Added index to ref key */}
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`state-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`affiliations[${index}].state`}
                            fieldLabel="State"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <SelectDropdown
                              disabled={clarificationId}
                              fullWidth
                              label="Select"
                              name={`affiliations[${index}].state`}
                              value={item?.state}
                              onChange={(e) => handleChangeState(e, index)}
                              onBlur={handleBlur}
                              error={Boolean(
                                touched.affiliations?.[index]?.state &&
                                  errors.affiliations?.[index]?.state
                              )}
                              helperText={
                                touched.affiliations?.[index]?.state &&
                                errors.affiliations?.[index]?.state
                              }
                              options={sateOp}
                              sx={textField}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography variant="h6">University Name</Typography>
                        {/* CORRECTED: Added index to ref key */}
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`universityName-${index}`] = el)
                          }
                        >
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`affiliations[${index}].university`}
                            fieldLabel="University Name"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <SelectDropdown
                              disabled={clarificationId}
                              fullWidth
                              label="Select"
                              name={`affiliations[${index}].university`}
                              value={item.university}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={Boolean(
                                touched.affiliations?.[index]?.university &&
                                  errors.affiliations?.[index]?.university
                              )}
                              helperText={
                                touched.affiliations?.[index]?.university &&
                                errors.affiliations?.[index]?.university
                              }
                              options={
                                values.affiliations[index].universityOption
                              }
                              sx={styeleTextDropdwon}
                            />
                          </ClarifiableField>
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography variant="h6">
                          Latest Affiliation letter to be uploaded
                        </Typography>
                        {/* CORRECTED: Added index to ref key */}
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[
                              `affiliationLetterDocument-${index}`
                            ] = el)
                          }
                        >
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`affiliations[${index}].file`}
                            fieldLabel=" Latest Affiliation letter to be uploaded"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <MuiFileUploadComponent
                              disabled={clarificationId}
                              name={`affiliations[${index}].file`}
                              value={item.file}
                              onClear={() =>
                                handleFileClear(`affiliations[${index}].file`)
                              }
                              acceptedFileTypes=".pdf"
                              onFileSelect={(file, error) => {
                                handleFileSelect(
                                  file,
                                  error,
                                  `affiliations[${index}].file`
                                );
                                if (file != null) {
                                  dispatch(setUploadFileTitle(true));
                                }
                              }}
                              onUpload={async (file) => {
                                const response = await handleUpload(
                                  file,
                                  `affiliations[${index}].file`
                                );
                                if (response?.success) {
                                  handleUploadSuccess(
                                    response,
                                    `affiliations[${index}].file`
                                  );
                                  await formik.setFieldValue(
                                    `affiliations[${index}].fileId`,
                                    response?.data?.mediaId || ""
                                  );
                                  dispatch(setUploadFileTitle(false));
                                  return response;
                                }
                              }}
                              fullWidth
                              fError={errors?.affiliations?.[index]?.fileId}
                              onBlur={handleBlur}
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
          <Grid size={6}>
            <Typography variant="h6">
              3.4 Specific Type of College(Discipline){requireSpan()}
              <HelpTooltip title={"Somthing need to Add here"} />
            </Typography>
            <Box ref={(el) => (fieldRefs.current["collegeDiscipline"] = el)}>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="specTypeOfCollege"
                fieldLabel="Specific Type of College(Discipline)"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <SelectDropdown
                  disabled={clarificationId}
                  fullWidth
                  label={"Select"}
                  name={"specTypeOfCollege"}
                  value={values["specTypeOfCollege"]}
                  onChange={handleChange}
                  error={
                    touched["specTypeOfCollege"] &&
                    Boolean(errors["specTypeOfCollege"])
                  }
                  helperText={
                    touched["specTypeOfCollege"] && errors["specTypeOfCollege"]
                  }
                  options={collegeByDisciplines}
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
          {/*3.5 Recognition Details  */}
          <Grid size={12}>
            <Typography variant="h6">
              3.5 Recognition Details{requireSpan()}
            </Typography>
          </Grid>
          {ugcSections.map((section) => {
            const dateKey = `${section.name}Date`;
            return (
              <Grid size={{ xs: 12, sm: 6 }} key={section.name}>
                <Typography variant="h6" mb={1}>
                  {section.label}
                </Typography>
                <Box ref={(el) => (fieldRefs.current[section.name] = el)}>
                  {/* <ClarifiableField
                     viewOnly={viewOnly}
                     fieldName={section.name}
                     fieldLabel={section.label}
                     values={values}
                     openClarificationDialog={openClarificationDialog}
                   > */}
                  <FormControl component="fieldset">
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
                    {touched?.[section.name] && errors?.[section.name] && (
                      <Typography color="error">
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
                      ref={(el) => (fieldRefs.current[section.fileRefId] = el)}
                    >
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={`${section.name}File`}
                        fieldLabel={section.name}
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
                          onFileSelect={(file, error) =>
                            handleFileSelect(file, error, `${section.name}File`)
                          }
                          onUpload={async (file) => {
                            const response = await handleUpload(
                              file,
                              `${section.name}File`
                            );
                            if (response?.success) {
                              handleUploadSuccess(
                                response,
                                `${section.name}File`
                              );
                              return response;
                            }
                          }}
                          maxFileSizeMB={values.uploadUGCFileSize}
                          fullWidth
                          fError={errors?.[`${section.name}FileFileId`]}
                          onBlur={handleBlur}
                          title={section.label}
                          mediaId={values?.[`${section.name}FileFileId`] || ""}
                          formik={formik}
                        />
                      </ClarifiableField>
                    </Box>

                    {/* Date Picker */}
                    <Box
                      mt={2}
                      ref={(el) => (fieldRefs.current[section.dateRefId] = el)}
                    >
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={dateKey}
                        fieldLabel="Select date (DD-MM-YYYY)"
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
                            formik.setFieldValue(dateKey, value);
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
                                  ? formik.errors?.[dateKey]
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

          {/*   3.6 Programme Details?*/}
          <Grid size={12}>
            <Typography variant="h6">
              3.6 Programme Details?{requireSpan()}
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ p: 1 }}>
              <Typography variant="subtitle1" pb={2}>
                Number of programmes (level-wise).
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
                        <Typography variant="subtitle1">Level</Typography>
                        {/* CORRECTED: Added pIndex to ref key */}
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
                              // label="Level"
                              name={`programmes[${pIndex}].level`}
                              value={prog.level}
                              onChange={(e) =>
                                handleProgrammeChange(
                                  pIndex,
                                  "level",
                                  e.target.value
                                )
                              }
                              onBlur={formik.handleBlur}
                              error={
                                Boolean(
                                  formik.errors.programmes?.[pIndex]?.level
                                ) &&
                                Boolean(
                                  formik.touched.programmes?.[pIndex]?.level
                                )
                              }
                              helperText={
                                formik.touched.programmes?.[pIndex]?.level &&
                                formik.errors.programmes?.[pIndex]?.level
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

                      <Grid size={6}>
                        <Typography variant="subtitle1">
                          No. of Programmes
                        </Typography>
                        {/* CORRECTED: Added pIndex to ref key */}
                        <Box
                          ref={(el) =>
                            (fieldRefs.current[`numberOfPrograms-${pIndex}`] =
                              el)
                          }
                        >
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`programmes[${pIndex}].numberOfProgrammes`}
                            fieldLabel="  No. of Programmes"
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
                              onInput={(e) => {
                                const val = e.target.value.replace(
                                  /[^0-9]/g,
                                  ""
                                );
                                if (parseInt(val, 10) > 10) {
                                  e.target.value = "10";
                                } else {
                                  e.target.value = val;
                                }
                              }}
                              onBlur={formik.handleBlur}
                              error={
                                Boolean(
                                  formik.errors.programmes?.[pIndex]
                                    ?.numberOfProgrammes
                                ) &&
                                Boolean(
                                  formik.touched.programmes?.[pIndex]
                                    ?.numberOfProgrammes
                                )
                              }
                              helperText={
                                formik.touched.programmes?.[pIndex]
                                  ?.numberOfProgrammes &&
                                formik.errors.programmes?.[pIndex]
                                  ?.numberOfProgrammes
                              }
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
                                        List of Programmes {dIndex + 1}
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
                                        Degree
                                      </Typography>
                                      <Box
                                        ref={(el) =>
                                          (fieldRefs.current[
                                            `degreeName-${levelId}-${dIndex}`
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
                                            onBlur={formik.handleBlur}
                                            error={
                                              Boolean(
                                                formik.errors.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]?.degree
                                              ) &&
                                              Boolean(
                                                formik.touched.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]?.degree
                                              )
                                            }
                                            helperText={
                                              formik.touched.programmes?.[
                                                pIndex
                                              ]?.disciplines?.[dIndex]
                                                ?.degree &&
                                              formik.errors.programmes?.[pIndex]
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
                                    {/* Specialization (Text) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 6,
                                        xl: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        Specialization
                                      </Typography>
                                      <Box
                                        ref={(el) =>
                                          (fieldRefs.current[
                                            `specializationName-${levelId}-${dIndex}`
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
                                            onBlur={formik.handleBlur}
                                            error={
                                              Boolean(
                                                formik.errors.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]
                                                  ?.specialization
                                              ) &&
                                              Boolean(
                                                formik.touched.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]
                                                  ?.specialization
                                              )
                                            }
                                            helperText={
                                              formik.touched.programmes?.[
                                                pIndex
                                              ]?.disciplines?.[dIndex]
                                                ?.specialization &&
                                              formik.errors.programmes?.[pIndex]
                                                ?.disciplines?.[dIndex]
                                                ?.specialization
                                            }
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
                                        Department
                                      </Typography>
                                      <Box
                                        ref={(el) =>
                                          (fieldRefs.current[
                                            `departmentName-${levelId}-${dIndex}`
                                          ] = el)
                                        }
                                      >
                                        {/* CORRECTED: Fixed copy-paste error in fieldName */}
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
                                            onBlur={formik.handleBlur}
                                            error={
                                              Boolean(
                                                formik.errors.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]
                                                  ?.department
                                              ) &&
                                              Boolean(
                                                formik.touched.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]
                                                  ?.department
                                              )
                                            }
                                            helperText={
                                              formik.touched.programmes?.[
                                                pIndex
                                              ]?.disciplines?.[dIndex]
                                                ?.department &&
                                              formik.errors.programmes?.[pIndex]
                                                ?.disciplines?.[dIndex]
                                                ?.department
                                            }
                                            sx={textField}
                                          />
                                        </ClarifiableField>
                                      </Box>
                                    </Grid>

                                    {/*University Affliated to*/}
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
                                          University affiliated to
                                        </Typography>
                                        <Box
                                          ref={(el) =>
                                            (fieldRefs.current[
                                              `universityAffiliated-${levelId}-${dIndex}`
                                            ] = el)
                                          }
                                        >
                                          <ClarifiableField
                                            viewOnly={viewOnly}
                                            fieldName={`programmes[${pIndex}].disciplines[${dIndex}].universityAffiliated`}
                                            fieldLabel="University affiliated to"
                                            values={values}
                                            openClarificationDialog={
                                              openClarificationDialog
                                            }
                                          >
                                            <SelectDropdown
                                              disabled={clarificationId}
                                              autoComplete="off"
                                              fullWidth
                                              name={`programmes[${pIndex}].disciplines[${dIndex}].universityAffiliated`}
                                              value={d["universityAffiliated"]}
                                              onChange={(e) =>
                                                handleDisciplineChange(
                                                  pIndex,
                                                  dIndex,
                                                  "universityAffiliated",
                                                  e.target.value
                                                )
                                              }
                                              onBlur={formik.handleBlur}
                                              error={
                                                Boolean(
                                                  formik.errors.programmes?.[
                                                    pIndex
                                                  ]?.disciplines?.[dIndex]?.[
                                                    "universityAffiliated"
                                                  ]
                                                ) &&
                                                Boolean(
                                                  formik.touched.programmes?.[
                                                    pIndex
                                                  ]?.disciplines?.[dIndex]?.[
                                                    "universityAffiliated"
                                                  ]
                                                )
                                              }
                                              helperText={
                                                formik.touched.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]?.[
                                                  "universityAffiliated"
                                                ] &&
                                                formik.errors.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]?.[
                                                  "universityAffiliated"
                                                ]
                                              }
                                              options={universityAllData}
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
                                        SRA Recognition
                                      </Typography>
                                      <Box
                                        ref={(el) =>
                                          (fieldRefs.current[
                                            `sraRecognitionStatus-${levelId}-${dIndex}`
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
                                            autoComplete="off"
                                            fullWidth
                                            name={`programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`}
                                            value={d["sRARecognition"]}
                                            onChange={(e) =>
                                              handleDisciplineChange(
                                                pIndex,
                                                dIndex,
                                                "sRARecognition",
                                                e.target.value
                                              )
                                            }
                                            onBlur={formik.handleBlur}
                                            error={
                                              Boolean(
                                                formik.errors.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]?.[
                                                  "sRARecognition"
                                                ]
                                              ) &&
                                              Boolean(
                                                formik.touched.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]?.[
                                                  "sRARecognition"
                                                ]
                                              )
                                            }
                                            helperText={
                                              formik.touched.programmes?.[
                                                pIndex
                                              ]?.disciplines?.[dIndex]?.[
                                                "sRARecognition"
                                              ] &&
                                              formik.errors.programmes?.[pIndex]
                                                ?.disciplines?.[dIndex]?.[
                                                "sRARecognition"
                                              ]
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

                                    {/* Status of Affiliation (Select) */}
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
                                          Status of Affiliation
                                        </Typography>
                                        <Box
                                          ref={(el) =>
                                            (fieldRefs.current[
                                              `affiliationStatus-${levelId}-${dIndex}`
                                            ] = el)
                                          }
                                        >
                                          <ClarifiableField
                                            viewOnly={viewOnly}
                                            fieldName={`programmes[${pIndex}].disciplines[${dIndex}].statusOfAffilation`}
                                            fieldLabel="Status of Affiliation"
                                            values={values}
                                            openClarificationDialog={
                                              openClarificationDialog
                                            }
                                          >
                                            <SelectDropdown
                                              disabled={clarificationId}
                                              autoComplete="off"
                                              fullWidth
                                              name={`programmes[${pIndex}].disciplines[${dIndex}].statusOfAffilation`}
                                              value={d["statusOfAffilation"]}
                                              onChange={(e) =>
                                                handleDisciplineChange(
                                                  pIndex,
                                                  dIndex,
                                                  "statusOfAffilation",
                                                  e.target.value
                                                )
                                              }
                                              onBlur={formik.handleBlur}
                                              error={
                                                Boolean(
                                                  formik.errors.programmes?.[
                                                    pIndex
                                                  ]?.disciplines?.[dIndex]?.[
                                                    "statusOfAffilation"
                                                  ]
                                                ) &&
                                                Boolean(
                                                  formik.touched.programmes?.[
                                                    pIndex
                                                  ]?.disciplines?.[dIndex]?.[
                                                    "statusOfAffilation"
                                                  ]
                                                )
                                              }
                                              helperText={
                                                formik.touched.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]?.[
                                                  "statusOfAffilation"
                                                ] &&
                                                formik.errors.programmes?.[
                                                  pIndex
                                                ]?.disciplines?.[dIndex]?.[
                                                  "statusOfAffilation"
                                                ]
                                              }
                                              options={statusOfAffilation}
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
