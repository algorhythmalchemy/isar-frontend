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
import {
  styeleTextDropdwon,
  textAreaStyle,
  textField,
} from "../TextFieldStyle";
import AddIcon from "@mui/icons-material/Add";
import { fallbackSchema, maxYear, minYear } from "./validationSchemas";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import MonthYearPicker from "./MonthYearPicker";
import DeleteIcon from "@mui/icons-material/Delete";
import FormHelperText from "@mui/material/FormHelperText";
import {
  fetchAllStates,
  getacadamicProgrammeLevel,
  getAcdamicDegree,
  getCollegeByDisciplines,
  getinstitutedetails,
  getsraRecognizationFirstDropdown,
  getsraRecognizationLevels,
  getStatusOfAllitation,
  getUniversityByStateId,
  submitCollegeStep3,
  submitStep3CollegeStatus,
  universityFetchAll,
  UpdateNewFile,
  UploadFile,
} from "@/lib/axiosApiServices";
// import { useFormik } from "formik";
import { setInstituteDetails } from "@/store/instituteSlice";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { useDispatch } from "react-redux";
import { useAuth } from "@/context/AuthContext";
import { useFormik } from "formik";
import { handleAcademicInfo } from "../formikHelpers";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import dayjs from "dayjs";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";

export default function AcademicInformationCollege({
  previewData,
  clarificationId,
  requireToUpadte,
  onUpdate,
}) {
  // const { values, errors, touched, handleChange, handleBlur, setFieldValue } =
  //   formik;
  const { authenticated, userInfo } = useAuth();

  console.log(requireToUpadte, "requireToUpadte");

  const userRegId = userInfo?.family_name;
  const theme = useTheme();
  const [sraFirstOption, setSraFirstOption] = useState([]);
  const [levelOption, setLevelOption] = useState([]);
  const [degreeOption, setDegreOption] = useState([]);
  const [sateOp, setSateOp] = useState([]);
  const [sraLevelOption, setSraLevelOption] = useState([]);
  const [collegeByDisciplines, setCollegeByDisciplines] = useState([]);
  const [statusOfAffilation, setStatusOfAffilation] = useState([]);
  const [universitynameOption, setUniversityOption] = useState([]);
  const [universityAllData, setUniversityAllData] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedSrs, setSelectedSrs] = useState([]);
  const dispatch = useDispatch();
  const [isSection, setisSection] = useState({});
  const { notify } = useNotifier();
  const [isAffiliatingUniversities, setIsAffiliatingUniversities] = useState(
    []
  );
  const [isTotalProgramsByLevel, setIsTotalProgramsByLevel] = useState([]);
  const [isAcademicProgramDetails, setIsAcademicProgramDetails] = useState({});
  const [isSraCompliance, setIsSraCompliance] = useState([]);
  const [isCollegeAffiliationDetails, setIsCollegeAffiliationDetails] =
    useState([]);

  useEffect(() => {
    if (requireToUpadte && Object.keys(requireToUpadte).length !== 0) {
      setisSection(requireToUpadte?.ugcRecognitionDetails);

      setIsSraCompliance(requireToUpadte?.sraCompliance?.recognizedPrograms);
      setIsAcademicProgramDetails(requireToUpadte?.academicProgramDetails);
      setIsAffiliatingUniversities(requireToUpadte?.affiliatingUniversities);
      setIsCollegeAffiliationDetails(
        requireToUpadte?.collegeAffiliationDetails
      );
    }
  }, [requireToUpadte]);

  const LevelOptionsMap = {
    degree: degreeOption,
    SRARecognition: sraLevelOption,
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
      typeOfCollege: "",
      typeOfCollegeFile: null,
      typeOfCollegeFileSize: 2,
      typeOfCollegeFileId: null,
      typeOfCollegeFileUrl: null,
      typeOfCollegeFileType: ".pdf",
      typeOfCollegeClarificationResponse: "",
      typeOfCollegeFileClarificationResponse: "",
      specTypeOfCollegeClarificationResponse: "",

      isSRA: true,
      sraRecognitions: [
        {
          sraRecognition: "",
          isSRAFile: "",
          isSRAFileClarificationResponse: "",
          isSRAFileId: null,
          isSRAFileUrl: null,
          sraRecognitionClarificationResponse: "",
        },
      ],
      isSRAFileSize: 2,
      isSRAFileType: ".pdf",
      affiliations: "",
      affiliationsFileId: null,
      affiliations: [
        {
          state: "",
          stateClarificationResponse: "",
          university: "",
          universityClarificationResponse: "",
          fileId: null,
          universityOption: [],
          file: null,
          fileClarificationResponse: "",
        },
      ],

      specTypeOfCollege: "",

      uploadUGCFileSize: 2,
      uploadUGCFileId: null,
      uploadUGCFileUrl: null,
      uploadUGCFileType: ".pdf",

      section2f: "",
      section2fClarificationResponse: "",
      section2fFile: "",
      section2fFileClarificationResponse: "",
      section2fFileSize: 2,
      section2fFileFileId: null,
      section2fFileUrl: null,
      section2fDateClarificationResponse: "",
      section2fDate: null,
      section2fFileType: ".pdf",

      section12B: "",
      section12BClarificationResponse: "",
      section12BFile: "",
      section12BFileClarificationResponse: "",
      section12BFileSize: 2,
      section12BDateClarificationResponse: "",
      section12BFileFileId: null,
      section12BFileUrl: null,
      section12BDate: null,
      section12BFileType: ".pdf",

      programmelevel: null,
      programmes: [
        {
          level: "",
          levelClarificationResponse: "",
          numberOfProgrammes: "",
          numberOfProgrammesClarificationResponse: "",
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
    onSubmit: (values) => {
      // console.log(values);
    },
  });

  const getStatusLabel = (status) => {
    if (!status) return "";
    switch (status.toLowerCase()) {
      case "yes":
        return "Yes";
      case "no":
        return "No";
      case "notapplicable":
        return "Not Applicable";
      default:
        return "";
    }
  };

  const UpdateMeassageResponse = async () => {
    const payload = {
      sraCompliance: {
        recognizedPrograms: formik?.values?.sraRecognitions.map((item) => ({
          selectedSra: {
            clarificationResponse: item?.isSRAFileClarificationResponse,
          },
          recognitionDocument: {
            clarificationResponse: item?.sraRecognitionClarificationResponse,
          },
        })),
      },

      collegeAffiliationDetails: {
        collegeType: {
          clarificationResponse:
            formik?.values?.typeOfCollegeClarificationResponse,
        },
        universityAffiliationDocument: {
          clarificationResponse:
            formik?.values?.typeOfCollegeFileClarificationResponse,
        },
        collegeDiscipline: {
          clarificationResponse:
            formik?.values?.specTypeOfCollegeClarificationResponse,
        },
      },
      affiliatingUniversities: formik?.values?.affiliations.map((item) => ({
        state: {
          clarificationResponse: item?.stateClarificationResponse,
        },
        universityName: {
          clarificationResponse: item?.universityClarificationResponse,
        },
        affiliationLetterDocument: {
          clarificationResponse: item?.fileClarificationResponse,
        },
      })),

      ugcRecognitionDetails: {
        section2f: {
          recognitionStatus: {
            clarificationResponse:
              formik?.values?.section2fClarificationResponse,
          },
          recognitionDocument: {
            clarificationResponse:
              formik?.values?.section12BFileClarificationResponse,
          },
          dateOfRecognition: {
            clarificationResponse:
              formik?.values?.section2fDateClarificationResponse,
          },
        },
        section12b: {
          recognitionStatus: {
            clarificationResponse:
              formik?.values?.section12BClarificationResponse,
          },
          recognitionDocument: {
            clarificationResponse:
              formik?.values?.section12BFileClarificationResponse,
          },
          dateOfRecognition: {
            clarificationResponse:
              formik?.values?.section12BDateClarificationResponse,
          },
        },
      },
      academicProgramDetails: {
        totalProgramsByLevel: formik.values?.programmes.map((item) => ({
          level: {
            clarificationResponse: item?.levelClarificationResponse,
          },
          numberOfPrograms: {
            clarificationResponse:
              item?.numberOfProgrammesClarificationResponse,
          },
        })),

        programDisciplinesByLevel: formik.values?.programmes?.map((item) => ({
          [item?.level]: item?.disciplines.map((discipline) => ({
            degreeName: {
              clarificationResponse: discipline?.degreeClarificationResponse,
            },
            departmentName: {
              clarificationResponse:
                discipline?.departmentClarificationResponse,
            },
            specializationName: {
              clarificationResponse:
                discipline?.specializationClarificationResponse,
            },
            sraRecognitionStatus: {
              clarificationResponse:
                discipline?.sRARecognitionClarificationResponse,
            },
            universityAffiliated: {
              clarificationResponse:
                discipline?.universityAffiliatedClarificationResponse,
            },
            affiliationStatus: {
              clarificationResponse:
                discipline?.statusOfAffilationClarificationResponse,
            },
          })),
        }))[0],
      },
    };

    try {
      if (clarificationId === undefined) {
        throw new Error("clarification ID is required");
      }
      const data = await submitStep3CollegeStatus(
        clarificationId,
        payload,
        userInfo?.instRole == "hei" ? "institution" : userInfo?.instRole
      );

      notify({
        message: `Successfully Updated`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (err) {
      notify({
        message: `${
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
    }
  };
  const saveAcademicInformationData = async () => {
    try {
      if (userRegId === undefined) {
        throw new Error("Institute ID is required");
      }

      const academicInformationForCollege = {
        sraCompliance: {
          isOffersRecognizedPrograms: formik.values.isSRA === "yes",
          recognizedPrograms:
            formik.values.isSRA === "yes"
              ? formik.values.sraRecognitions.map((item) => ({
                  selectedSra: item.sraRecognition,
                  recognitionDocument: {
                    fileId: item.isSRAFileId || "", // uploaded file token
                    purpose: "recognizedProgram-recognitionDocument",
                  },
                }))
              : [],
        },
        collegeAffiliationDetails: {
          collegeType: formik.values.typeOfCollege,
          universityAffiliationDocument: {
            fileId: formik.values?.typeOfCollegeFileId || "",
            purpose: "universityAffiliationDocument",
          },
          collegeDiscipline: formik.values.specTypeOfCollege,
        },
        affiliatingUniversities:
          formik.values.typeOfCollege === "Stand-alone Institution"
            ? []
            : formik.values.affiliations.map((item) => ({
                state: item.state,
                universityName: item.university,
                affiliationLetterDocument: {
                  fileId: item.fileId || "",
                  purpose: "affiliationLetterDocument",
                },
              })),

        ugcRecognitionDetails: {
          section2f: {
            recognitionStatus: getStatusLabel(formik.values.section2f),
            recognitionDocument: {
              fileId: formik.values?.section2fFileFileId || "",
              purpose: ["no", "notapplicable"].includes(
                formik.values?.section2f?.toLowerCase?.()
              )
                ? ""
                : "affiliationLetterDocument",
            },
            dateOfRecognition: ["no", "notapplicable"].includes(
              formik.values?.section2f?.toLowerCase?.()
            )
              ? ""
              : dayjs(formik.values.section2fDate).format("DD-MM-YYYY"),
          },
          section12b: {
            recognitionStatus: getStatusLabel(formik.values.section12B),
            recognitionDocument: {
              fileId: formik.values?.section12BFileFileId || "",
              purpose: ["no", "notapplicable"].includes(
                formik.values?.section12B?.toLowerCase?.()
              )
                ? ""
                : "affiliationLetterDocument",
            },
            dateOfRecognition: ["no", "notapplicable"].includes(
              formik.values?.section12B?.toLowerCase?.()
            )
              ? ""
              : dayjs(formik.values.section12BDate).format("DD-MM-YYYY"),
          },
        },
        academicProgramDetails: {
          totalProgramsByLevel:
            formik.values.programmes.length > 0
              ? formik.values.programmes.every(
                  (prog) => prog?.level && prog.numberOfProgrammes
                )
                ? formik.values.programmes.map((prog) => ({
                    level: prog?.level,
                    numberOfPrograms: prog.numberOfProgrammes,
                  }))
                : []
              : [],
          programDisciplinesByLevel: formik.values.programmes.reduce(
            (acc, prog) => {
              if (prog?.level) {
                acc[prog?.level] = prog.disciplines.map((disc) => ({
                  degreeName: disc.degree || "",
                  specializationName: disc.specialization || "",
                  departmentName: disc.department || "",
                  universityAffiliated: disc.universityAffiliated || "",
                  sraRecognitionStatus: disc.sRARecognition || "",
                  affiliationStatus: disc.statusOfAffilation || "",
                }));
              }
              return acc;
            },
            {}
          ),
        },
      };
      const saveDataStep1 = await submitCollegeStep3(
        userRegId,
        academicInformationForCollege
      );
      UpdateMeassageResponse();

      onUpdate();

      notify({
        message: saveDataStep1.message || `Successfully Updated`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    } catch (err) {
      notify({
        message: `${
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
    }
  };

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
      showFileAndDate: true,
      label: "section2f",
    },
    {
      label: "Section 12B of the UGC Act",
      name: "section12B",
      label: "section12b",
      showFileAndDate: true,
    },
  ];
  const disciplineFields = [
    { label: "Degree", name: "degree" },
    { label: "Specialization", name: "specialization" },
    { label: "Department", name: "department" },
    { label: "University affiliated to", name: "universityAffiliated" },
    { label: "SRA Recognition", name: "SRARecognition" },
    { label: "Status Of Affiliation", name: "StatusOfAffilation" },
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
        const [degreeRes, sraRes] = await Promise.all([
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
        console.error(`Error fetching level-based dropdowns for ${value}`, err);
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

  const handleAddProgramme = () => {
    const updated = [...formik.values.programmes];
    updated.push({ level: "", numberOfProgrammes: "", disciplines: [] });
    formik.setFieldValue("programmes", updated);
  };

  const handleRemoveProgramme = (index) => {
    const updated = [...formik.values.programmes];
    updated.splice(index, 1);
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
      .catch((error) => {
        console.error("Error fetching university dropdowns:", error);
      })
      .finally(() => {
        setDropdownLoading(false);
      });
  }, []);

  const handleAddAffiliation = () => {
    const newAffiliation = { state: "", university: "", file: "" };

    const currentList = Array.isArray(values.affiliations)
      ? values.affiliations
      : [];

    setFieldValue("affiliations", [...currentList, newAffiliation]);
  };

  const handleRemoveAffiliation = (index) => {
    const updated = values.affiliations.filter((_, i) => i !== index);
    setFieldValue("affiliations", updated);
  };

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
          // setUniversityOption(newData);
          formik.setFieldValue(
            `affiliations[${index}].universityOption`,
            newData
          );
        }
      })
      .catch((err) => {
        // console.log(":Errror fetchAllStates", err);
      })
      .finally(() => {});
  };

  const handleChangeState = (e, index) => {
    const { value } = e.target;
    setFieldValue(`affiliations[${index}].state`, value);
    if (value) {
      getUniversityOptions(value, index);
    } else {
      // Clear university options if state is cleared
      setUniversityOption((prev) => {
        const updated = [...prev];
        updated[index] = [];
        return updated;
      });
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
  // const getinstitutedData = async () => {
  //   try {
  //     const response = await getinstitutedetails(userInfo.username);
  //     if (response) {
  //       dispatch(setInstituteDetails(response));
  //       if (response?.completedSteps === 0 || response?.completedSteps < 4) {
  //         setActiveStep(response?.completedSteps);
  //       }
  //       formik.setFieldValue("aisheId", response?.basicDetails?.mhrdAisheId);
  //       formik.setFieldValue(
  //         "instiRegisteredMobile",
  //         response?.basicDetails?.mobileNo
  //       );
  //       formik.setFieldValue(
  //         "instiRegisteredEmail",
  //         response?.basicDetails?.institutionEmailId
  //       );
  //       formik.setFieldValue(
  //         "collegeName",
  //         response?.basicDetails?.nameOfInstitute
  //       );
  //     }
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  const handleRadioChange = (event, fieldName, sectionName, dateKey) => {
    const value = event.target.value;
    formik.setFieldValue(sectionName, value);

    if (value !== "yes") {
      formik.setFieldValue(`${fieldName}`, null);
      formik.setFieldValue(`${fieldName}File`, null);
      formik.setFieldValue(`${fieldName}FileId`, null);
      formik.setFieldValue(`${sectionName}File`, null);
      formik.setFieldValue(`${sectionName}FileId`, "");
      formik.setFieldValue(dateKey, null);
      formik.setFieldTouched(fieldName, false);
      formik.setFieldError(fieldName, undefined);
      if (sectionName === "isSRA") {
        // 3.2 Clear sraRecognitions
        formik.setFieldValue("sraRecognitions", [
          {
            sraRecognition: "",
            isSRAFile: "",
            isSRAFileId: null,
            isSRAFileUrl: null,
          },
        ]);
        //3.6 Clear programmes
        formik.setFieldValue("programmelevel", null);
        formik.setFieldValue("programmes", [
          {
            level: "",
            numberOfProgrammes: "",
            disciplines: [
              {
                degree: "",
                specialization: "",
                department: "",
                sRARecognition: "",
              },
            ],
          },
        ]);
      }

      if (sectionName === "hasRegionalCentre") {
        formik.setFieldValue("campuses", [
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
        ]);
      }
    }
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
        // console.log(":Errror fetchAllStates", err);
      })
      .finally(() => {});
  };

  useEffect(() => {
    getSateOptions();
  }, []);

  const handlePreData = async () => {
    await handleAcademicInfo(
      formik,
      previewData.academicInformationForClg,
      getUniversityOptions,
      getAcdamicDegree,
      getsraRecognizationFirstDropdown
    );
  };

  useEffect(() => {
    if (previewData?.academicInformationForClg) {
      handlePreData();
    }
  }, [previewData]);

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
      // console.log("mediaid", response?.data?.mediaId);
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
    // formData.append('userId', instituteDetails.id);
    // console.log('fomrData', formData);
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

  useEffect(() => {
    if (formik.values.programmes.length === 0) {
      formik.setFieldValue("programmes", [
        {
          level: "",
          numberOfProgrammes: "",
          disciplines: [],
        },
      ]);
    }
  }, [formik.values.programmes]);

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
            <FormControl component="fieldset">
              <RadioGroup
                sx={{ mt: 1, color: "grey" }}
                row
                name="typeOfCollege"
                value={values.typeOfCollege || " "}
                onChange={(e) => {
                  const selectedType = e.target.value;
                  handleChange(e);
                  setFieldValue("typeOfCollege", selectedType);

                  if (selectedType === "Stand-alone Institution") {
                    setFieldValue("isSRA", "yes");
                    setFieldValue("affiliations", []);
                  } else {
                    setFieldValue("isSRA", "no");
                    setFieldValue("programmes", []);
                  }
                }}
                onBlur={handleBlur}
              >
                <FormControlLabel
                  disabled={
                    !isCollegeAffiliationDetails.collegeType
                      ?.isClarificationRequired
                  }
                  value="Affiliated College"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="Affiliated College"
                />
                <FormControlLabel
                  disabled={
                    !isCollegeAffiliationDetails?.collegeType
                      ?.isClarificationRequired
                  }
                  value="Autonomous College"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="Autonomous College"
                />
                <FormControlLabel
                  disabled={
                    !isCollegeAffiliationDetails?.collegeType
                      ?.isClarificationRequired
                  }
                  value="Stand-alone Institution"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="Stand-alone Institution"
                />
              </RadioGroup>
              {touched?.typeOfCollege && errors?.typeOfCollege && (
                <Typography color="error">{errors?.typeOfCollege}</Typography>
              )}

              {isCollegeAffiliationDetails?.collegeType
                ?.isClarificationRequired && (
                <>
                  <FormControl>
                    <TextField
                      sx={textAreaStyle}
                      label="clarification message"
                      name="typeOfCollegeClarificationResponse"
                      multiline
                      rows={2} // You can adjust this number based on the desired height
                      value={formik.values.typeOfCollegeClarificationResponse}
                      onChange={(e) => {
                        formik.setFieldValue(
                          "typeOfCollegeClarificationResponse",
                          e.target.value
                        );
                      }}
                    />
                  </FormControl>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      isCollegeAffiliationDetails?.collegeType
                        .clarificationMessage
                    }
                  </Typography>
                </>
              )}
            </FormControl>
            {values.typeOfCollege && (
              <Box
                display={"flex"}
                alignItems="center"
                justifyContent={"flex-start"}
                mt={5}
              >
                <MuiFileUploadComponent
                  disabled={
                    !isCollegeAffiliationDetails?.universityAffiliationDocument
                      ?.isClarificationRequired
                  }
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
            {isCollegeAffiliationDetails?.universityAffiliationDocument
              ?.isClarificationRequired && (
              <>
                <FormControl>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="typeOfCollegeFileClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.typeOfCollegeFileClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "typeOfCollegeFileClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
                <Typography
                  component="div" // render as block-level <div>
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {
                    isCollegeAffiliationDetails?.universityAffiliationDocument
                      .clarificationMessage
                  }
                </Typography>
              </>
            )}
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
            <FormControl component="fieldset">
              <RadioGroup
                sx={{ mt: 1, color: "grey" }}
                row
                name="isSRA"
                value={values.isSRA}
                // onChange={(e) =>
                //   handleRadioChange(e, "sraRecognition", "isSRA", "")
                // }
                onChange={(e) => {
                  const selectedValue = e.target.value;
                  setFieldValue("isSRA", selectedValue);
                  if (selectedValue === "no") {
                    setFieldValue("sraRecognitions", []);
                  } else if (
                    selectedValue === "yes" &&
                    values.typeOfCollege !== "Stand-alone Institution"
                  ) {
                    setFieldValue(
                      "sraRecognitions",
                      values.sraRecognitions.length
                        ? values.sraRecognitions
                        : [
                            {
                              sraRecognition: "",
                              isSRAFile: "",
                              isSRAFileId: null,
                              isSRAFileUrl: null,
                            },
                          ]
                    );
                  }
                }}
              >
                <FormControlLabel
                  disabled={true}
                  value="yes"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="Yes"
                />
                <FormControlLabel
                  disabled={true}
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
                          <SelectDropdown
                            fullWidth
                            label={"Select"}
                            disabled={
                              !isSraCompliance?.[index]?.selectedSra
                                ?.isClarificationRequired
                            }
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
                              const oldValue = updated[index]["sraRecognition"]; // previous srs vale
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
                                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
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

                          {isSraCompliance?.[index]?.selectedSra
                            ?.isClarificationRequired && (
                            <>
                              <Typography
                                component="div"
                                color="error"
                                variant="body2"
                                sx={{ wordBreak: "break-word" }}
                              >
                                {
                                  isSraCompliance?.[index].selectedSra
                                    ?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label="clarification message"
                                  multiline
                                  rows={2} // You can adjust this number based on the desired height
                                  name={`sraRecognitions[${index}].sraRecognitionClarificationResponse`}
                                  value={
                                    sra?.["sraRecognitionClarificationResponse"]
                                  }
                                  onChange={(e) => {
                                    const value = e.target.value;
                                    setFieldValue(
                                      `sraRecognitions[${index}].sraRecognitionClarificationResponse`,
                                      value
                                    );
                                    const updated = [
                                      ...formik.values.sraRecognitions,
                                    ];
                                    const oldValue =
                                      updated[index][
                                        "sraRecognitionClarificationResponse"
                                      ]; // previous srs vale
                                    updated[index][
                                      "sraRecognitionClarificationResponse"
                                    ] = value;

                                    setSelectedSrs((prev) => {
                                      const filtered = prev.filter(
                                        (v) => v !== oldValue
                                      ); // remove old
                                      return [...filtered, value]; // add new
                                    });
                                  }}
                                />
                              </FormControl>
                            </>
                          )}
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Box
                            display={"flex"}
                            alignItems="center"
                            justifyContent={"flex-start"}
                            mt={5}
                          >
                            <MuiFileUploadComponent
                              name={`sraRecognitions[${index}].isSRAFile`}
                              disabled={
                                !isSraCompliance?.[index]?.recognitionDocument
                                  ?.isClarificationRequired
                              }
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
                                errors?.sraRecognitions?.[index]?.isSRAFileId
                              }
                              onBlur={handleBlur}
                              title={"Choose a file"}
                              mediaId={
                                values?.sraRecognitions?.[index]?.isSRAFileId ||
                                ""
                              }
                              formik={formik}
                            />
                          </Box>
                          {isSraCompliance?.[index]?.recognitionDocument
                            ?.isClarificationRequired &&
                            (<>
                              {" "}
                              <FormControl>
                                <TextField
                                  sx={textAreaStyle}
                                  label="clarification message"
                                  name={`sraRecognitions[${index}].isSRAFileClarificationResponse`}
                                  multiline
                                  rows={2} // You can adjust this number based on the desired height
                                  value={sra?.isSRAFileClarificationResponse}
                                  onChange={(e) => {
                                    formik.setFieldValue(
                                      `sraRecognitions[${index}].isSRAFileClarificationResponse`,
                                      e.target.value
                                    );
                                  }}
                                />
                              </FormControl>
                              <Typography color="error" variant="body2" mt={1}>
                                {
                                  isSraCompliance?.[index].recognitionDocument
                                    ?.clarificationMessage
                                }
                              </Typography>
                            </>)()}
                        </Grid>
                        {/* {index === values?.sraRecognitions.length - 1 && (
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
                        )} */}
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
                          md:
                            values.affiliations.length > 1 &&
                            index === values.affiliations.length - 1
                              ? 3
                              : 4,
                        }}
                      >
                        <Typography variant="h6">State</Typography>
                        <SelectDropdown
                          disabled={
                            !isAffiliatingUniversities[index]?.state
                              ?.isClarificationRequired
                          }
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

                        {isAffiliatingUniversities[index]?.state
                          ?.isClarificationRequired && (
                          <>
                            <Typography color="error">
                              {
                                isAffiliatingUniversities[index]?.state
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`affiliations[${index}].stateClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `affiliations[${index}].stateClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography variant="h6">University Name</Typography>
                        <SelectDropdown
                          disabled={
                            !isAffiliatingUniversities[index]?.universityName
                              ?.isClarificationRequired
                          }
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
                          options={values.affiliations[index].universityOption}
                          sx={styeleTextDropdwon}
                        />

                        {isAffiliatingUniversities[index]?.universityName
                          ?.isClarificationRequired && (
                          <>
                            <Typography
                              component="div" // render as block-level <div>
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                isAffiliatingUniversities[index]?.universityName
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`affiliations[${index}].universityClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `affiliations[${index}].universityClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography variant="h6">
                          Latest Affiliation letter to be uploaded
                        </Typography>
                        <MuiFileUploadComponent
                          name={`affiliations[${index}].file`}
                          disabled={
                            !isAffiliatingUniversities[index]
                              ?.affiliationLetterDocument
                              ?.isClarificationRequired
                          }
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
                          mediaId={values?.affiliations?.[index]?.fileId || ""}
                          formik={formik}
                        />

                        {isAffiliatingUniversities[index]
                          ?.affiliationLetterDocument
                          ?.isClarificationRequired && (
                          <>
                            <Typography
                              component="div"
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                isAffiliatingUniversities[index]
                                  ?.affiliationLetterDocument
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`affiliations[${index}].fileClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `affiliations[${index}].fileClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6, md: 1 }} textAlign="right">
                        {values.affiliations.length > 1 &&
                          index === values.affiliations.length - 1 && (
                            <IconButton
                              onClick={() => handleRemoveAffiliation(index)}
                            >
                              <DeleteIcon color="error" />
                            </IconButton>
                          )}
                      </Grid>
                    </Grid>
                  ))}

                {/* <Box textAlign="center" mt={2}>
                <IconButton onClick={handleAddAffiliation} color="primary">
                  <AddIcon />
                </IconButton>
              </Box> */}
              </Box>
            </Grid>
          )}

          <Grid size={6}>
            <Typography variant="h6">
              3.4 Specific Type of College(Discipline){requireSpan()}
              <HelpTooltip title={"Somthing need to Add here"} />
            </Typography>
            <SelectDropdown
              fullWidth
              label={"Select"}
              disabled={
                !isCollegeAffiliationDetails?.collegeDiscipline
                  ?.isClarificationRequired
              }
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
                    px: 14, // add horizontal padding
                    py: 5, // add vertical padding
                  },
                },
                MenuListProps: {
                  disablePadding: true, // remove default list padding
                },
              }}
            />
            {isCollegeAffiliationDetails?.collegeDiscipline
              ?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {
                    isCollegeAffiliationDetails?.collegeDiscipline
                      .clarificationMessage
                  }
                </Typography>

                <FormControl fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="specTypeOfCollegeClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={
                      formik?.values?.specTypeOfCollegeClarificationResponse
                    }
                    onChange={(e) => {
                      formik.setFieldValue(
                        "specTypeOfCollegeClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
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

                <FormControl component="fieldset">
                  <RadioGroup
                    row
                    name={section.name}
                    value={values[section.name]}
                    onChange={(e) =>
                      handleRadioChange(
                        e,
                        `${section.name}File`,
                        section.name,
                        `${section.name}Date`
                      )
                    }
                    sx={{ color: "grey" }}
                  >
                    {["Yes", "No", "Not Applicable"].map((option) => (
                      <FormControlLabel
                        disabled={
                          !isSection[section?.label]?.recognitionDocument
                            ?.isClarificationRequired
                        }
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

                  {isSection?.[section?.label]?.recognitionStatus
                    ?.clarificationMessage && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isSection[section?.label]?.recognitionStatus
                            ?.clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          name={`${section.name}ClarificationResponse`}
                          value={
                            values?.[`${section.name}ClarificationResponse`]
                          }
                          onChange={(e) => {
                            formik.setFieldValue(
                              `${section.name}ClarificationResponse`,
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                  {touched?.[section.name] && errors?.[section.name] && (
                    <Typography color="error">
                      {errors[section.name]}
                    </Typography>
                  )}
                </FormControl>

                {section.showFileAndDate && values[section.name] === "Yes" && (
                  <>
                    {/* File Upload */}
                    <Box display="flex" mt={1}>
                      <MuiFileUploadComponent
                        disabled={
                          !isSection[section?.label]?.recognitionDocument
                            ?.isClarificationRequired
                        }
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
                    </Box>
                    {isSection?.[section?.label]?.recognitionDocument
                      ?.isClarificationRequired && (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            isSection[section?.label]?.recognitionDocument
                              ?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="clarification message"
                            multiline
                            rows={2} // You can adjust this number based on the desired height
                            name={`${section.name}FileClarificationResponse`}
                            value={
                              values?.[
                                `${section.name}FileClarificationResponse`
                              ]
                            }
                            onChange={(e) => {
                              formik.setFieldValue(
                                `${section.name}FileClarificationResponse`,
                                e.target.value
                              );
                            }}
                          />
                        </FormControl>
                      </>
                    )}

                    {/* Date Picker */}
                    <Box>
                      <TextField
                        disabled={
                          !isSection[section?.label]?.recognitionDocument
                            ?.isClarificationRequired
                        }
                        autoComplete="off"
                        required
                        label="Select date (DD-MM-YYYY)"
                        name={dateKey}
                        type="date"
                        value={values?.[dateKey]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        slotProps={{
                          inputLabel: {
                            shrink: true,
                          },
                          htmlInput: {
                            max: maxYear,
                            min: values?.doeotuDate,
                          },
                        }}
                        placeholder="MM-YYYY"
                        helperText={touched?.[dateKey] && errors?.[dateKey]}
                        error={touched?.[dateKey] && Boolean(errors?.[dateKey])}
                        sx={textField}
                        fullWidth
                      />
                      {isSection?.[section?.label]?.dateOfRecognition
                        ?.isClarificationRequired && (
                        <>
                          <Typography
                            component="div"
                            color="error"
                            variant="body2"
                            sx={{ wordBreak: "break-word" }}
                          >
                            {
                              isSection?.[section?.label]?.dateOfRecognition
                                ?.clarificationMessage
                            }
                          </Typography>
                          <FormControl component="fieldset" fullWidth>
                            <TextField
                              sx={textAreaStyle}
                              label="clarification message"
                              multiline
                              rows={2} // You can adjust this number based on the desired height
                              name={`${section.name}DateClarificationResponse`}
                              value={
                                values?.[
                                  `${section.name}DateClarificationResponse`
                                ]
                              }
                              onChange={(e) => {
                                formik.setFieldValue(
                                  `${section.name}DateClarificationResponse`,
                                  e.target.value
                                );
                              }}
                            />
                          </FormControl>
                        </>
                      )}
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
                        <SelectDropdown
                          disabled={
                            !isAcademicProgramDetails?.totalProgramsByLevel?.[
                              pIndex
                            ]?.level?.isClarificationRequired
                          }
                          autoComplete="off"
                          fullWidth
                          // label="Level"
                          name={`programmes?.[${pIndex}]?.level`}
                          value={prog?.level}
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
                            Boolean(formik.touched.programmes?.[pIndex]?.level)
                          }
                          helperText={
                            formik.touched.programmes?.[pIndex]?.level &&
                            formik.errors.programmes?.[pIndex]?.level
                          }
                          options={levelOption.filter(
                            (opt) =>
                              !selectedLevels.includes(opt.value) ||
                              opt.value === prog?.level
                          )}
                          sx={styeleTextDropdwon}
                        />
                        {isAcademicProgramDetails?.totalProgramsByLevel?.[
                          pIndex
                        ]?.level?.isClarificationRequired && (
                          <>
                            <Typography
                              component="div"
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                isAcademicProgramDetails
                                  ?.totalProgramsByLevel?.[pIndex]?.level
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`programmes[${pIndex}].levelClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                value={
                                  formik.values
                                    .nameofministryClarificationResponse
                                }
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `programmes[${pIndex}].levelClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
                      </Grid>

                      <Grid size={6}>
                        <Typography variant="subtitle1">
                          No. of Programmes
                        </Typography>
                        <TextField
                          autoComplete="off"
                          fullWidth
                          disabled={
                            !isAcademicProgramDetails?.totalProgramsByLevel?.[
                              pIndex
                            ]?.numberOfPrograms?.isClarificationRequired
                          } // label="No. of Programmes"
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
                            const val = e.target.value.replace(/[^0-9]/g, "");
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
                        {isAcademicProgramDetails?.totalProgramsByLevel?.[
                          pIndex
                        ]?.numberOfPrograms?.isClarificationRequired && (
                          <>
                            <Typography
                              component="div"
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                isAcademicProgramDetails
                                  ?.totalProgramsByLevel?.[pIndex]
                                  .numberOfPrograms?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`programmes[${pIndex}].numberOfProgrammesClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `programmes[${pIndex}].numberOfProgrammesClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
                      </Grid>
                      {/* <Grid size={2}>
                        {pIndex === formik.values.programmes.length - 1 && (
                          <Box
                            display={"flex"}
                            justifyContent={"center"}
                            alignItems={"center"}
                          >
                            <IconButton
                              onClick={handleAddProgramme}
                              sx={{
                                borderRadius: "5px",
                                px: "10px",
                                mr: 1,
                              }}
                              color="primary"
                            >
                              <AddIcon />
                            </IconButton>
                            {pIndex !== 0 && (
                              <IconButton
                                onClick={() => handleRemoveProgramme(pIndex)}
                                sx={{
                                  ml: 1,
                                  borderRadius: "5px",
                                  px: "10px",
                                }}
                                color="error"
                              >
                                <DeleteIcon />
                              </IconButton>
                            )}
                          </Box>
                        )}
                      </Grid> */}

                      {/* Discipline Section */}
                      <Grid size={12}>
                        <Box>
                          {prog?.disciplines?.length > 0 &&
                            prog?.disciplines.map((d, dIndex) => (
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
                                      md: 4,
                                      xl: 2,
                                      lg: 4,
                                      sm: 4,
                                    }}
                                  >
                                    <Typography variant="subtitle1">
                                      Degree
                                    </Typography>
                                    <SelectDropdown
                                      disabled={
                                        !isAcademicProgramDetails
                                          .programDisciplinesByLevel?.[
                                          prog?.level
                                        ]?.[dIndex]?.degreeName
                                          ?.isClarificationRequired
                                      }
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
                                          formik.errors.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.degree
                                        ) &&
                                        Boolean(
                                          formik.touched.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.degree
                                        )
                                      }
                                      helperText={
                                        formik.touched.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.degree &&
                                        formik.errors.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.degree
                                      }
                                      // options={values.programmes[pIndex].degreeOptions || []}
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
                                    {isAcademicProgramDetails
                                      .programDisciplinesByLevel?.[
                                      prog?.level
                                    ]?.[dIndex]?.degreeName
                                      ?.isClarificationRequired && (
                                      <>
                                        <Typography
                                          component="div"
                                          color="error"
                                          variant="body2"
                                          sx={{ wordBreak: "break-word" }}
                                        >
                                          {
                                            isAcademicProgramDetails
                                              .programDisciplinesByLevel?.[
                                              prog?.level
                                            ]?.[dIndex]?.degreeName
                                              ?.clarificationMessage
                                          }
                                        </Typography>
                                        <FormControl
                                          component="fieldset"
                                          fullWidth
                                        >
                                          <TextField
                                            sx={textAreaStyle}
                                            label="clarification message"
                                            name={`programmes[${pIndex}]?.disciplines[${dIndex}]?.degreeClarificationResponse`}
                                            multiline
                                            rows={2} // You can adjust this number based on the desired height
                                            onChange={(e) => {
                                              formik.setFieldValue(
                                                `programmes[${pIndex}].disciplines[${dIndex}].degreeClarificationResponse`,
                                                e.target.value
                                              );
                                            }}
                                          />
                                        </FormControl>
                                      </>
                                    )}
                                  </Grid>
                                  {/* Specialization (Text) */}
                                  <Grid
                                    size={{
                                      xs: 12,
                                      md: 4,
                                      xl: 2,
                                      lg: 4,
                                      sm: 4,
                                    }}
                                  >
                                    <Typography variant="subtitle1">
                                      Specialization
                                    </Typography>
                                    <TextField
                                      disabled={
                                        !isAcademicProgramDetails
                                          .programDisciplinesByLevel?.[
                                          prog?.level
                                        ]?.[dIndex]?.specializationName
                                          ?.isClarificationRequired
                                      }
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
                                          formik.errors.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]
                                            ?.specialization
                                        ) &&
                                        Boolean(
                                          formik.touched.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]
                                            ?.specialization
                                        )
                                      }
                                      helperText={
                                        formik.touched.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.specialization &&
                                        formik.errors.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.specialization
                                      }
                                      sx={textField}
                                    />
                                    {isAcademicProgramDetails
                                      .programDisciplinesByLevel?.[
                                      prog?.level
                                    ]?.[dIndex]?.specializationName
                                      ?.isClarificationRequired && (
                                      <>
                                        <Typography
                                          component="div"
                                          color="error"
                                          variant="body2"
                                          sx={{ wordBreak: "break-word" }}
                                        >
                                          {
                                            isAcademicProgramDetails
                                              .programDisciplinesByLevel?.[
                                              prog?.level
                                            ]?.[dIndex]?.specializationName
                                              ?.clarificationMessage
                                          }
                                        </Typography>
                                        <FormControl
                                          component="fieldset"
                                          fullWidth
                                        >
                                          <TextField
                                            sx={textAreaStyle}
                                            label="clarification message"
                                            name={`programmes[${pIndex}]?.disciplines[${dIndex}]?.specializationClarificationResponse`}
                                            multiline
                                            rows={2} // You can adjust this number based on the desired height
                                            onChange={(e) => {
                                              formik.setFieldValue(
                                                `programmes[${pIndex}].disciplines[${dIndex}].specializationClarificationResponse`,
                                                e.target.value
                                              );
                                            }}
                                          />
                                        </FormControl>
                                      </>
                                    )}
                                  </Grid>

                                  {/* Department (Text) */}
                                  <Grid
                                    size={{
                                      xs: 12,
                                      md: 4,
                                      xl: 2,
                                      lg: 4,
                                      sm: 4,
                                    }}
                                  >
                                    <Typography variant="subtitle1">
                                      Department
                                    </Typography>
                                    <TextField
                                      disabled={
                                        !isAcademicProgramDetails
                                          .programDisciplinesByLevel?.[
                                          prog?.level
                                        ]?.[dIndex]?.departmentName
                                          ?.isClarificationRequired
                                      }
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
                                          formik.errors.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.department
                                        ) &&
                                        Boolean(
                                          formik.touched.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.department
                                        )
                                      }
                                      helperText={
                                        formik.touched.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.department &&
                                        formik.errors.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.department
                                      }
                                      sx={textField}
                                    />
                                    {isAcademicProgramDetails
                                      .programDisciplinesByLevel?.[
                                      prog?.level
                                    ]?.[dIndex]?.departmentName
                                      ?.isClarificationRequired && (
                                      <>
                                        <Typography
                                          component="div"
                                          color="error"
                                          variant="body2"
                                          sx={{ wordBreak: "break-word" }}
                                        >
                                          {
                                            isAcademicProgramDetails
                                              .programDisciplinesByLevel?.[
                                              prog.level
                                            ]?.[dIndex]?.departmentName
                                              ?.clarificationMessage
                                          }
                                        </Typography>
                                        <FormControl
                                          component="fieldset"
                                          fullWidth
                                        >
                                          <TextField
                                            sx={textAreaStyle}
                                            label="clarification message"
                                            name={`programmes[${pIndex}]?.disciplines?.[${dIndex}]?.departmentClarificationResponse`}
                                            multiline
                                            rows={2} // You can adjust this number based on the desired height
                                            onChange={(e) => {
                                              formik.setFieldValue(
                                                `programmes[${pIndex}].disciplines[${dIndex}].departmentClarificationResponse`,
                                                e.target.value
                                              );
                                            }}
                                          />
                                        </FormControl>
                                      </>
                                    )}
                                  </Grid>

                                  {/*University Affliated to*/}

                                  {values.typeOfCollege !==
                                    "Stand-alone Institution" && (
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 4,
                                        xl: 2,
                                        lg: 4,
                                        sm: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        University affiliated to
                                      </Typography>
                                      <SelectDropdown
                                        disabled={
                                          !isAcademicProgramDetails
                                            .programDisciplinesByLevel?.[
                                            prog.level
                                          ]?.[dIndex]?.universityAffiliated
                                            ?.isClarificationRequired
                                        }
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
                                            formik.errors.programmes?.[pIndex]
                                              ?.disciplines?.[dIndex]?.[
                                              "universityAffiliated"
                                            ]
                                          ) &&
                                          Boolean(
                                            formik.touched.programmes?.[pIndex]
                                              ?.disciplines?.[dIndex]?.[
                                              "universityAffiliated"
                                            ]
                                          )
                                        }
                                        helperText={
                                          formik.touched.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.[
                                            "universityAffiliated"
                                          ] &&
                                          formik.errors.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.[
                                            "universityAffiliated"
                                          ]
                                        }
                                        options={universityAllData}
                                        sx={styeleTextDropdwon}
                                      />
                                      {isAcademicProgramDetails
                                        .programDisciplinesByLevel?.[
                                        prog.level
                                      ]?.[dIndex]?.universityAffiliated
                                        ?.isClarificationRequired && (
                                        <>
                                          <Typography
                                            component="div" // render as block-level <div>
                                            color="error"
                                            variant="body2"
                                            sx={{ wordBreak: "break-word" }} // wrap long messages
                                          >
                                            {
                                              isAcademicProgramDetails
                                                .programDisciplinesByLevel?.[
                                                prog.level
                                              ]?.[dIndex]?.universityAffiliated
                                                ?.clarificationMessage
                                            }
                                          </Typography>

                                          <FormControl
                                            component="fieldset"
                                            fullWidth
                                          >
                                            <TextField
                                              sx={textAreaStyle}
                                              label="clarification message"
                                              name={`programmes[${pIndex}].disciplines[${dIndex}].universityAffiliatedClarificationResponse`}
                                              multiline
                                              rows={2} // You can adjust this number based on the desired height
                                              onChange={(e) => {
                                                formik.setFieldValue(
                                                  `programmes[${pIndex}].disciplines[${dIndex}].universityAffiliatedClarificationResponse`,
                                                  e.target.value
                                                );
                                              }}
                                            />
                                          </FormControl>
                                        </>
                                      )}
                                    </Grid>
                                  )}
                                  {/* SRA Recognition (Text) */}
                                  <Grid
                                    size={{
                                      xs: 12,
                                      md: 4,
                                      xl: 2,
                                      lg: 4,
                                      sm: 4,
                                    }}
                                  >
                                    <Typography variant="subtitle1">
                                      SRA Recognition
                                    </Typography>
                                    <SelectDropdown
                                      disabled={
                                        !isAcademicProgramDetails
                                          ?.programDisciplinesByLevel?.[
                                          prog?.level
                                        ]?.[dIndex]?.sraRecognitionStatus
                                          ?.isClarificationRequired
                                      }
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
                                          formik.errors.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.[
                                            "sRARecognition"
                                          ]
                                        ) &&
                                        Boolean(
                                          formik.touched.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.[
                                            "sRARecognition"
                                          ]
                                        )
                                      }
                                      helperText={
                                        formik.touched.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.[
                                          "sRARecognition"
                                        ] &&
                                        formik.errors.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.[
                                          "sRARecognition"
                                        ]
                                      }
                                      // options={(
                                      //   values.programmes[pIndex].SRARecognitionOptions || []
                                      // ).filter(
                                      //   (sraOpt) =>
                                      //     !getUsedSRARecognitions(pIndex, dIndex).includes(
                                      //       sraOpt.value,
                                      //     ) || sraOpt.value === d.sRARecognition,
                                      // )}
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
                                    {isAcademicProgramDetails
                                      .programDisciplinesByLevel?.[
                                      prog.level
                                    ]?.[dIndex]?.sraRecognitionStatus
                                      ?.isClarificationRequired && (
                                      <>
                                        <Typography
                                          component="div"
                                          color="error"
                                          variant="body2"
                                          sx={{ wordBreak: "break-word" }}
                                        >
                                          {
                                            isAcademicProgramDetails
                                              .programDisciplinesByLevel?.[
                                              prog.level
                                            ]?.[dIndex]?.sraRecognitionStatus
                                              ?.clarificationMessage
                                          }
                                        </Typography>
                                        <FormControl
                                          component="fieldset"
                                          fullWidth
                                        >
                                          <TextField
                                            sx={textAreaStyle}
                                            label="clarification message"
                                            name={`programmes[${pIndex}].disciplines[${dIndex}].sRARecognitionClarificationResponse`}
                                            multiline
                                            rows={2} // You can adjust this number based on the desired height
                                            onChange={(e) => {
                                              formik.setFieldValue(
                                                `programmes[${pIndex}].disciplines[${dIndex}].sRARecognitionClarificationResponse`,
                                                e.target.value
                                              );
                                            }}
                                          />
                                        </FormControl>
                                      </>
                                    )}
                                  </Grid>

                                  {/* Status of Affiliation (Select) */}
                                  {values.typeOfCollege !==
                                    "Stand-alone Institution" && (
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 4,
                                        xl: 2,
                                        lg: 4,
                                        sm: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        Status of Affiliation
                                      </Typography>
                                      <SelectDropdown
                                        disabled={
                                          !isAcademicProgramDetails
                                            .programDisciplinesByLevel?.[
                                            prog.level
                                          ]?.[dIndex]?.affiliationStatus
                                            ?.clarificationMessage
                                        }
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
                                            formik.errors.programmes?.[pIndex]
                                              ?.disciplines?.[dIndex]?.[
                                              "statusOfAffilation"
                                            ]
                                          ) &&
                                          Boolean(
                                            formik.touched.programmes?.[pIndex]
                                              ?.disciplines?.[dIndex]?.[
                                              "statusOfAffilation"
                                            ]
                                          )
                                        }
                                        helperText={
                                          formik.touched.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.[
                                            "statusOfAffilation"
                                          ] &&
                                          formik.errors.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.[
                                            "statusOfAffilation"
                                          ]
                                        }
                                        options={statusOfAffilation}
                                        sx={styeleTextDropdwon}
                                      />

                                      {isAcademicProgramDetails
                                        .programDisciplinesByLevel?.[
                                        prog.level
                                      ]?.[dIndex]?.affiliationStatus
                                        ?.isClarificationRequired && (
                                        <>
                                          <Typography
                                            component="div"
                                            color="error"
                                            variant="body2"
                                            sx={{ wordBreak: "break-word" }}
                                          >
                                            {
                                              isAcademicProgramDetails
                                                .programDisciplinesByLevel?.[
                                                prog.level
                                              ]?.[dIndex]?.affiliationStatus
                                                ?.clarificationMessage
                                            }
                                          </Typography>
                                          <FormControl
                                            component="fieldset"
                                            fullWidth
                                          >
                                            <TextField
                                              sx={textAreaStyle}
                                              label="clarification message"
                                              name={`programmes[${pIndex}].disciplines[${dIndex}].statusOfAffilationClarificationResponse`}
                                              multiline
                                              rows={2} // You can adjust this number based on the desired height
                                              onChange={(e) => {
                                                formik.setFieldValue(
                                                  `programmes[${pIndex}].disciplines[${dIndex}].statusOfAffilationClarificationResponse`,
                                                  e.target.value
                                                );
                                              }}
                                            />
                                          </FormControl>
                                        </>
                                      )}
                                    </Grid>
                                  )}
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
        </Grid>

        <Grid
          container
          justifyContent="center"
          sx={{ mt: 2 }}
          size={{ xs: 12 }}
        >
          <Grid item>
            <Button
              variant="contained"
              color="warning"
              onClick={() => {
                // console.log(basicEligibility);
                saveAcademicInformationData();
              }}
            >
              Update
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
