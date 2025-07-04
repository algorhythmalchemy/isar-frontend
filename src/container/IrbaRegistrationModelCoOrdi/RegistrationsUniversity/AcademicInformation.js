import { useTheme } from "@emotion/react";
import Box from "@mui/material/Box";
import React, { useEffect, useState } from "react";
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
import IconButton from "@mui/material/IconButton";
import SelectDropdown from "@/components/SelectDropdown";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import { styeleTextDropdwon, textField } from "../TextFieldStyle";
import AddIcon from "@mui/icons-material/Add";
import { fallbackSchema, maxDate, maxYear, minYear } from "./validationSchemas";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import MonthYearPicker from "./MonthYearPicker";
import DeleteIcon from "@mui/icons-material/Delete";
import FormHelperText from "@mui/material/FormHelperText";
import {
  clarificationStep3University,
  fetchAllStates,
  getacadamicProgrammeLevel,
  getAcdamicDegree,
  getCentralMinistry,
  getsraRecognizationFirstDropdown,
  getsraRecognizationLevels,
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
import {
  buildClarificationData,
  useClarificationMapper,
} from "@/components/Clarification/clarificationMapper";
import ClarifiableField from "@/components/Clarification/ClarifiableField";
import { handleAcademicInfoUni } from "../formikHelpers";
import { useClarificationMapperForUniAcadanicInfo } from "@/components/Clarification/clarificationmapperForUniAcadamicInfo";
import { setLoader } from "@/store/uiHelperSlice";

export default function AcademicInformation({
  previewData,
  clarificationData,
  handlePreClarificationAll,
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
    // The mapper must dynamically replace '[${index}]' with the actual index (0, 1, 2...).
    "sraRecognitions[${index}].sraRecognition":
      "sraCompliance.recognizedPrograms[${index}].selectedSra",
    "sraRecognitions[${index}].isSRAFile":
      "sraCompliance.recognizedPrograms[${index}].recognitionDocument",

    // 3.2 Regional Centres / Campuses
    // The mapper must dynamically replace '[${index}]' with the actual index.
    "campuses[${index}].nameofcampus":
      "recognizedRegionalUnits[${index}].campusName",
    "campuses[${index}].uploadUGC":
      "recognizedRegionalUnits[${index}].approvalDocument",
    "campuses[${index}].country": "recognizedRegionalUnits[${index}].country",
    "campuses[${index}].state": "recognizedRegionalUnits[${index}].state",
    "campuses[${index}].address": "recognizedRegionalUnits[${index}].address",

    // 3.3 UGC Recognition Details
    section2fFile: "ugcRecognitionDetails.section2f.recognitionDocument",
    section2fDate: "ugcRecognitionDetails.section2f.dateOfRecognition",
    section12BFile: "ugcRecognitionDetails.section12b.recognitionDocument",
    section12BDate: "ugcRecognitionDetails.section12b.dateOfRecognition",
    section3: "ugcRecognitionDetails.section3.recognitionStatus", // Note: This maps the radio button value
    section3File: "ugcRecognitionDetails.section3.recognitionDocument",
    section3Date: "ugcRecognitionDetails.section3.dateOfRecognition",

    // 3.4 Parent Ministry Jurisdiction
    isUniversitystatecentral: "parentMinistryJurisdiction.jurisdictionType",
    nameofministry: "parentMinistryJurisdiction.nameOfTheMinistry",
    isministryFile: "parentMinistryJurisdiction.jurisdictionDocument",

    // 3.5 Academic Programme Details

    // Part 1: Level-wise program counts
    // The mapper must dynamically replace '[${index}]' with the actual index.
    "programmes[${index}].level":
      "academicProgramDetails.totalProgramsByLevel[${index}].level",
    "programmes[${index}].numberOfProgrammes":
      "academicProgramDetails.totalProgramsByLevel[${index}].numberOfPrograms",

    // Part 2: Discipline details by level
    // SPECIAL HANDLING REQUIRED: The mapper needs to be more advanced for this part.
    // It must parse pIndex and dIndex from the Formik field name,
    // then look up the actual `levelId` from `formik.values.programmes[pIndex].level`,
    // and finally, use that `levelId` to construct the backend path.
    "programmes[${pIndex}].disciplines[${dIndex}].degree":
      "academicProgramDetails.programDisciplinesByLevel.[LEVEL_ID].[${dIndex}].degreeName",
    "programmes[${pIndex}].disciplines[${dIndex}].department":
      "academicProgramDetails.programDisciplinesByLevel.[LEVEL_ID].[${dIndex}].departmentName",
    "programmes[${pIndex}].disciplines[${dIndex}].specialization":
      "academicProgramDetails.programDisciplinesByLevel.[LEVEL_ID].[${dIndex}].specializationName",
    "programmes[${pIndex}].disciplines[${dIndex}].sRARecognition":
      "academicProgramDetails.programDisciplinesByLevel.[LEVEL_ID].[${dIndex}].sraRecognitionStatus",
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

    // 1. Update Formik state (optional for UI)
    // await formik.setFieldValue(`clarificationData.${field}`, {
    //   isClarificationRequired: true,
    //   clarificationMessage: message,
    // });

    // 2. Build payload using combined data (old + new message)
    const newClarificationData = {
      ...formik.values.clarificationData,
      [field]: {
        isClarificationRequired: true,
        clarificationMessage: message,
      },
    };
    // await formik.setFieldValue("clarificationData", newClarificationData);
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

    try {
      const res = await clarificationStep3University(payload, clarificationId);
      handlePreClarificationAll(clarificationId);
      notify({
        message: `${res?.message || "Success"}`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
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
    onSubmit: (values) => {
      console.log(values);
    },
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
    },
    {
      label: "Section 12B of the UGC Act",
      name: "section12B",
      showFileAndDate: true,
    },
    {
      label: "Section 3 of the UGC Act",
      name: "section3",
      showFileAndDate: true,
    },
  ];

  const handleProgrammeChange = async (index, field, value) => {
    const updated = [...formik.values.programmes];

    // For level selection - update selectedLevels state
    if (field === "level") {
      const oldValue = updated[index][field]; // previous level
      updated[index][field] = value;

      // Manage selectedLevels
      setSelectedLevels((prev) => {
        const filtered = prev.filter((v) => v !== oldValue); // remove old
        return [...filtered, value]; // add new
      });

      const filteredSRA = sraFirstOption.filter((opt) =>
        values?.sraRecognitions.some((rec) => rec.sraRecognition === opt.value)
      );
      updated[index].SRARecognitionOptions = filteredSRA || [];

      try {
        const [
          degreeRes,
          // sraRes
        ] = await Promise.all([
          getAcdamicDegree(value),
          // getsraRecognizationLevels(), // 👈 your SRA-recognition API
        ]);

        updated[index].degreeOptions =
          degreeRes?.data?.map((deg) => ({
            label: deg.programName,
            value: deg.programId,
          })) || [];

        // updated[index].SRARecognitionOptions =
        //   sraRes?.data?.map((sra) => ({
        //     label: sra.sraName,
        //     value: sra.sraId,
        //   })) || [];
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

  const handleAddProgramme = () => {
    const updated = [...formik.values.programmes];
    updated.push({
      level: "",
      numberOfProgrammes: "",
      disciplines: [],
      degreeOptions: [],
      SRARecognitionOptions: [],
    });
    formik.setFieldValue("programmes", updated);
  };

  const handleRemoveProgramme = (index) => {
    const removedLevel = values.programmes[index].level;
    const updated = [...values.programmes];
    updated.splice(index, 1);
    setFieldValue("programmes", updated);

    setSelectedLevels((prev) => prev.filter((val) => val !== removedLevel));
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

  const getUsedSRARecognitions = (currentProgIndex, currentDiscIndex) => {
    const used = [];
    const disciplines = values.programmes[currentProgIndex]?.disciplines || [];

    disciplines.forEach((disc, dIndex) => {
      if (dIndex !== currentDiscIndex && disc.sRARecognition) {
        used.push(disc.sRARecognition);
      }
    });

    return used;
  };

  const handleAddCampus = (setFieldValue, values) => {
    const newCampus = {
      nameofcampus: "",
      uploadUGC: null,
      country: "",
      state: "",
      address: "",
    };
    setFieldValue("campuses", [...values.campuses, newCampus]);
  };

  const handleRemoveCampus = (indexToRemove) => {
    const updated = [...values.campuses];
    updated.splice(indexToRemove, 1);
    setFieldValue("campuses", updated);
  };

  const fetchDropdowns = async () => {
    return Promise.all([
      getsraRecognizationFirstDropdown(),
      getacadamicProgrammeLevel(),
      // getAcdamicDegree(),
      // getsraRecognizationLevels(),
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
          console.log("res univeristy name", res);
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
      .catch((err) => {
        console.log(":Errror fetchAllStates", err);
      })
      .finally(() => {});
  };

  useEffect(() => {
    getSateOptions();

    setDropdownLoading(true);

    fetchDropdowns()
      .then(
        ([
          sraFirstOptionRes,
          levelOptionRes,
          // degreeLevelres, sraLevelOption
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
          // setDegreOption(degreeLevelres);
          // setSraLevelOption(sraLevelOption);
        }
      )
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
    const data = previewData?.academicInformation || null;
    if (data) {
      handlePreData(data);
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
        ? await UpdateNewFile(UpdatedFormData) // update existing file
        : await UploadFile(formData);
      // const res = await UploadFile(formData); // <- actual API call
      if (res?.status === 200 || res?.success) {
        return res;
      } else {
        return {
          success: false,
          error: res?.message || "Unexpected server error.",
        };
      }
    } catch (error) {
      console.error("Upload error:", error);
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
            <ClarifiableField
              viewOnly={viewOnly}
              fieldName="isSRA"
              fieldLabel="Does the university offer any programmes recognized by any
                  other Statutory Regulatory Authority (SRA)"
              values={values}
              openClarificationDialog={openClarificationDialog}
            >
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
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label="Yes"
                  />
                  <FormControlLabel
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
            </ClarifiableField>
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
                          <ClarifiableField
                            viewOnly={viewOnly}
                            fieldName={`sraRecognitions[${index}].sraRecognition`}
                            fieldLabel="Select"
                            values={values}
                            openClarificationDialog={openClarificationDialog}
                          >
                            <SelectDropdown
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
                                    px: 14, // add horizontal padding
                                    py: 5, // add vertical padding
                                  },
                                },
                                MenuListProps: {
                                  disablePadding: true, // remove default list padding
                                },
                              }}
                            />
                          </ClarifiableField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Box
                            display={"flex"}
                            alignItems="center"
                            justifyContent={"flex-start"}
                            mt={5}
                          >
                            <ClarifiableField
                              viewOnly={viewOnly}
                              fieldName={`sraRecognitions[${index}].isSRAFile`}
                              fieldLabel="Choose a file"
                              values={values}
                              openClarificationDialog={openClarificationDialog}
                            >
                              <MuiFileUploadComponent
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
                        </Grid>
                        {index === values?.sraRecognitions.length - 1 && (
                          <Grid
                            size={12}
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                          >
                            <Button
                              variant="outlined"
                              onClick={() => {
                                const newSra = {
                                  sraRecognition: "",
                                  isSRAFile: "",
                                  isSRAFileId: null,
                                  isSRAFileUrl: null,
                                };
                                setFieldValue("sraRecognitions", [
                                  ...values.sraRecognitions,
                                  newSra,
                                ]);
                              }}
                              sx={{
                                color: "primary",
                                px: 4,
                                py: 1,
                              }}
                            >
                              <AddIcon />
                            </Button>
                            {index !== 0 && (
                              <IconButton
                                aria-label="remove"
                                sx={{ ml: 1 }}
                                onClick={() => {
                                  const removedSrs =
                                    values.sraRecognitions[index]
                                      .sraRecognition;
                                  const updated = [...values.sraRecognitions];
                                  updated.splice(index, 1);
                                  setFieldValue("sraRecognitions", updated);
                                  setSelectedSrs((prev) =>
                                    prev.filter((val) => val !== removedSrs)
                                  );
                                }}
                                size="large"
                                color="error"
                              >
                                <DeleteIcon />
                              </IconButton>
                            )}
                          </Grid>
                        )}
                      </Grid>
                    </Box>
                  </React.Fragment>
                );
              })}
          </Grid>
          {/* 3.2 Does the university have a duly recognized */}

          <Grid size={12}>
            <FormControl required>
              <Typography variant="h6">
                3.2 Does the university have a duly recognized Regional
                Centre/Offshore/off campus/multiple campus/PG Center
                {requireSpan()}
              </Typography>
              <ClarifiableField
                viewOnly={viewOnly}
                fieldName="hasRegionalCentre"
                fieldLabel="Does the university have a duly recognized Regional
                Centre/Offshore/off campus/multiple campus/PG Center"
                values={values}
                openClarificationDialog={openClarificationDialog}
              >
                <RadioGroup
                  row
                  name="hasRegionalCentre"
                  value={values.hasRegionalCentre}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  sx={{ mt: 2, color: "grey" }}
                >
                  <FormControlLabel
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label="Yes"
                  />
                  <FormControlLabel
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label="No"
                  />
                </RadioGroup>
              </ClarifiableField>
              {touched.hasRegionalCentre && errors.hasRegionalCentre && (
                <Typography color="error" variant="caption">
                  {errors.hasRegionalCentre}
                </Typography>
              )}
            </FormControl>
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
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={`campuses[${index}].nameofcampus`}
                        fieldLabel="Name of the University"
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        <TextField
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
                        <ClarifiableField
                          viewOnly={viewOnly}
                          fieldName={`campuses[${index}].uploadUGC`}
                          fieldLabel="Upload UGC/MoE approval letter/provision in the
                        university act"
                          values={values}
                          openClarificationDialog={openClarificationDialog}
                        >
                          <MuiFileUploadComponent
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
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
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
                              value="yes"
                              control={<Radio sx={{ color: "grey" }} />}
                              label="India"
                            />
                            <FormControlLabel
                              value="no"
                              control={<Radio sx={{ color: "grey" }} />}
                              label="Other"
                            />
                          </RadioGroup>
                        </FormControl>
                      </ClarifiableField>
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={`campuses[${index}].state`}
                        fieldLabel="Select"
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        {campus.country === "yes" ? (
                          <SelectDropdown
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
                                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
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
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }} mt={1.5}>
                      <Typography variant="h6">Address</Typography>
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={`campuses[${index}].address`}
                        fieldLabel="Address"
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        <TextField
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
                    </Grid>
                    {index === values?.campuses.length - 1 && (
                      <Grid
                        size={12}
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        gap={2}
                      >
                        <Button
                          variant="outlined"
                          onClick={() => handleAddCampus(setFieldValue, values)}
                          sx={{
                            color: "primary",
                            px: 4,
                            py: 1,
                          }}
                        >
                          <AddIcon />
                        </Button>
                        {index !== 0 && (
                          <IconButton
                            aria-label="remove"
                            sx={{ ml: 1 }}
                            onClick={() => handleRemoveCampus(index)}
                            size="large"
                          >
                            <DeleteIcon />
                          </IconButton>
                        )}
                      </Grid>
                    )}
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
                <ClarifiableField
                  viewOnly={viewOnly}
                  fieldName={section.name}
                  fieldLabel={section.label}
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                >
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
                      {["yes", "no", "notapplicable"].map((option) => (
                        <FormControlLabel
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
                </ClarifiableField>

                {section.showFileAndDate && values[section.name] === "yes" && (
                  <>
                    {/* File Upload */}
                    <Box display="flex" mt={1}>
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={`${section.name}File`}
                        fieldLabel={section.label}
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        <MuiFileUploadComponent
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
                    <Box>
                      {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <Box mt={2}>
                          <MonthYearPicker
                            name={dateKey}
                            label="Select date (MM-YYYY)"
                            value={values?.[dateKey] || null}
                            onChange={(field, newValue) => setFieldValue(field, newValue)}
                            onBlur={handleBlur}
                            error={touched?.[dateKey] && Boolean(errors?.[dateKey])}
                            helperText={touched?.[dateKey] && errors?.[dateKey]}
                            minDate={values?.doeotuDate}
                            maxDate={maxDate}
                          />
                        </Box>
                      </LocalizationProvider> */}
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={dateKey}
                        fieldLabel={`Select date for ${section.label}`}
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        <DatePicker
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
                              // CORRECT: Use dateKey to access touched and errors state
                              helperText:
                                formik.touched?.[dateKey] &&
                                formik.errors?.[dateKey]
                                  ? formik.errors[dateKey]
                                  : " ",
                              error: Boolean(
                                formik.touched?.[dateKey] &&
                                  formik.errors?.[dateKey]
                              ),
                              size: "small",
                              style: textField,
                            },
                          }}
                        />
                      </ClarifiableField>
                      {/* <TextField
                        autoComplete="off"
                        required
                        label="Select date (DD-MM-YYYY)"
                        name={dateKey}
                        type="date"
                        value={values?.[dateKey] || null}
                        onChange={handleChange}
                        slotProps={{
                          inputLabel: {
                            shrink: true,
                          },
                          htmlInput: {
                            max: maxYear,
                            min: values?.[dateKey],
                            placeholder: 'DD-MM-YYYY',
                          },
                        }}
                        placeholder="DD-MM-YYYY"
                        helperText={touched?.[dateKey] && errors?.[dateKey]}
                        error={touched?.[dateKey] && Boolean(errors?.[dateKey])}
                        sx={textField}
                        fullWidth
                      /> */}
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
            <ClarifiableField
              viewOnly={viewOnly}
              fieldName="isUniversityministry"
              fieldLabel="Is the university direct under the purview of the parent
              Ministry/Authority?"
              values={values}
              openClarificationDialog={openClarificationDialog}
            >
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
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label="Yes"
                  />
                  <FormControlLabel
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
            </ClarifiableField>
          </Grid>

          {values.isUniversityministry === "yes" && (
            <Grid size={12}>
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
                      value="State"
                      control={<Radio sx={{ color: "grey" }} />}
                      label="State"
                    />
                    <FormControlLabel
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
            </Grid>
          )}

          {["State", "Central"].includes(values.isUniversitystatecentral) && (
            <>
              <Grid size={{ xs: 12, md: 6 }}>
                <ClarifiableField
                  viewOnly={viewOnly}
                  fieldName="nameofministry"
                  fieldLabel="Select"
                  values={values}
                  openClarificationDialog={openClarificationDialog}
                >
                  <SelectDropdown
                    fullWidth
                    label="Select"
                    name="nameofministry"
                    value={values.nameofministry}
                    onChange={handleChange}
                    error={
                      touched.nameofministry && Boolean(errors.nameofministry)
                    }
                    helperText={touched.nameofministry && errors.nameofministry}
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
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="flex-start"
                  mt={1}
                >
                  <ClarifiableField
                    viewOnly={viewOnly}
                    fieldName="isministryFile"
                    fieldLabel="Upload proof of establishment"
                    values={values}
                    openClarificationDialog={openClarificationDialog}
                  >
                    <MuiFileUploadComponent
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
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={`programmes[${pIndex}].level`}
                        fieldLabel="Level"
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        <SelectDropdown
                          autoComplete="off"
                          fullWidth
                          // label="Level"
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
                          // options={programmelevel}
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
                    </Grid>

                    <Grid size={5}>
                      <Typography variant="subtitle1">
                        No. of Programmes
                      </Typography>
                      <ClarifiableField
                        viewOnly={viewOnly}
                        fieldName={`programmes[${pIndex}].numberOfProgrammes`}
                        fieldLabel="No. of Programmes"
                        values={values}
                        openClarificationDialog={openClarificationDialog}
                      >
                        <TextField
                          autoComplete="off"
                          fullWidth
                          // label="No. of Programmes"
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
                              touched?.programmes?.[pIndex]?.numberOfProgrammes
                            )
                          }
                          helperText={
                            touched?.programmes?.[pIndex]?.numberOfProgrammes &&
                            errors?.programmes?.[pIndex]?.numberOfProgrammes
                          }
                          sx={textField}
                        />
                      </ClarifiableField>
                    </Grid>

                    <Grid size={2} mt={4}>
                      {pIndex === values.programmes.length - 1 &&
                        values.programmes?.[pIndex]?.level && (
                          <>
                            {levelOption.length > selectedLevels.length && (
                              <IconButton
                                onClick={handleAddProgramme}
                                sx={{
                                  backgroundColor: (theme) =>
                                    theme.palette.primary.light,
                                  color: "#fff",
                                  borderRadius: "5px",
                                  px: "10px",
                                }}
                              >
                                <AddIcon />
                              </IconButton>
                            )}
                            {pIndex !== 0 && (
                              <IconButton
                                onClick={() => handleRemoveProgramme(pIndex)}
                                sx={{ ml: 1 }}
                              >
                                <DeleteIcon />
                              </IconButton>
                            )}
                          </>
                        )}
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
                              <Grid
                                size={{ xs: 12, md: 4, xl: 3, lg: 4, sm: 4 }}
                              >
                                <Typography variant="subtitle1">
                                  Degree
                                </Typography>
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
                                    // options={values.programmes[pIndex].degreeOptions || []}

                                    options={(
                                      values.programmes[pIndex].degreeOptions ||
                                      []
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
                              </Grid>
                              {/* Specialization (Text) */}
                              <Grid
                                size={{ xs: 12, md: 4, xl: 3, lg: 4, sm: 4 }}
                              >
                                <Typography variant="subtitle1">
                                  Specialization
                                </Typography>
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
                                        ?.disciplines?.[dIndex]?.specialization
                                    }
                                    sx={textField}
                                  />
                                </ClarifiableField>
                              </Grid>

                              {/* Department (Text) */}
                              <Grid
                                size={{ xs: 12, md: 4, xl: 3, lg: 4, sm: 4 }}
                              >
                                <Typography variant="subtitle1">
                                  Department
                                </Typography>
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
                              </Grid>
                              <Grid
                                size={{ xs: 12, md: 4, xl: 3, lg: 4, sm: 4 }}
                              >
                                <Typography variant="subtitle1">
                                  SRA Recognition
                                </Typography>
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
                                        ?.disciplines?.[dIndex]?.sRARecognition
                                    }
                                    options={
                                      values.programmes[pIndex]
                                        .SRARecognitionOptions || []
                                    }
                                    // options={(
                                    //   values.programmes[pIndex].SRARecognitionOptions || []
                                    // ).filter(
                                    //   (sraOpt) =>
                                    //     !getUsedSRARecognitions(pIndex, dIndex).includes(
                                    //       sraOpt.value,
                                    //     ) || sraOpt.value === d.sRARecognition,
                                    // )}
                                    sx={styeleTextDropdwon}
                                  />
                                </ClarifiableField>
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
