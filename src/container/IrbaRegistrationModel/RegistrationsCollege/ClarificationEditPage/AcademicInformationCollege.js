import { useTheme } from "@emotion/react";
import Box from "@mui/material/Box";
import React, { useEffect, useMemo, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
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
  clarificationMessageStyle,
  styeleTextDropdwon,
  textAreaStyle,
  textField,
} from "../../TextFieldStyle";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  fetchAllStates,
  getacadamicProgrammeLevel,
  getAcdamicDegree,
  getCollegeByDisciplines,
  getsraRecognizationFirstDropdown,
  getStatusOfAllitation,
  getUniversityByStateId,
  submitCollegeStep3,
  submitStep3CollegeStatus,
  universityFetchAll,
  UpdateNewFile,
  UploadFile,
} from "@/lib/axiosApiServices";
// import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { useAuth } from "@/context/AuthContext";
import { getIn, useFormik } from "formik";
import { handleAcademicInfo } from "../../formikHelpers";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import dayjs from "dayjs";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";
import * as Yup from "yup";
import { useRouter } from "next/router";
import FeildShower from "../../FeildShower";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import HelpTooltip from "../../HelpToolTip";
import { maxYear } from "../validationSchemas";
import CommonMessageBox from "../../CommonMessageBox";
import { hasClarificationMessage } from "@/utils/constant";
import { AcademicValidationSchema } from "./GeneralDetailsValidationSchema";
import { useTranslation } from "react-i18next";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useSnackbarContext } from "@/context/SnackBarContext";
import AddIcon from "@mui/icons-material/Add";

export default function AcademicInformationCollege({
  previewData,
  clarificationId,
  requireToUpadte,
  onUpdate,
  setExpandedIndex,
  summaryData,
  status,
  setUIsUpadte,
}) {
  // const { values, errors, touched, handleChange, handleBlur, setFieldValue } =
  //   formik;
  const { authenticated, userInfo } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();
  const institutionId = userInfo?.instituteId;
  const userRegId = userInfo?.family_name;
  const theme = useTheme();
  const [sraFirstOption, setSraFirstOption] = useState([]);
  const [levelOption, setLevelOption] = useState([]);
  const [sateOp, setSateOp] = useState([]);
  const [collegeByDisciplines, setCollegeByDisciplines] = useState([]);
  const [statusOfAffilation, setStatusOfAffilation] = useState([]);
  const [universityAllData, setUniversityAllData] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedSrs, setSelectedSrs] = useState([]);
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const { showSnackbar } = useSnackbarContext();

  useEffect(() => {
    if (!router.isReady) return;

    const attemptScroll = () => {
      const rawHash = window.location.hash;
      if (!rawHash) return;

      const hash = rawHash.substring(1); // remove #

      const match = summaryData.find((item) => item?.fieldId == hash);
      if (match) {
        setExpandedIndex(2);
      }

      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    };

    attemptScroll();
  }, [router.isReady, router.asPath]);

  useEffect(() => {
    if (requireToUpadte && Object.keys(requireToUpadte).length !== 0) {
      setFieldValue(
        "affiliatingUniversities",
        requireToUpadte?.affiliatingUniversities || []
      );

      setFieldValue(
        "collegeAffiliationDetails",
        requireToUpadte?.collegeAffiliationDetails || []
      );

      setFieldValue(
        "ugcRecognitionDetails",
        requireToUpadte?.ugcRecognitionDetails
      );
      setFieldValue(
        "sraCompliance.recognizedPrograms",
        requireToUpadte?.sraCompliance?.recognizedPrograms || []
      );

      setFieldValue(
        "sraCompliance.isOffersRecognizedPrograms",
        requireToUpadte?.sraCompliance?.isOffersRecognizedPrograms || {}
      );

      setFieldValue(
        `totalProgramsByLevel`,
        requireToUpadte?.academicProgramDetails?.totalProgramsByLevel || []
      );
      setFieldValue(
        `programDisciplinesByLevel`,
        requireToUpadte?.academicProgramDetails?.programDisciplinesByLevel || {}
      );
    }
  }, [requireToUpadte]);

  const ClarificationSchema = Yup.lazy((value) => {
    // if flag is true, require clarificationResponse
    if (value && value?.isClarificationRequired) {
      return Yup.object({
        isClarificationRequired: Yup.boolean().required(
          t("Clarification response is required")
        ),
        clarificationResponse: Yup.string()
          .min(5, t("Clarification response must be at least 5 characters"))
          .max(500, t("Clarification response cannot exceed 500 characters"))
          .required(t("Clarification response is required")),
      });
    }

    // otherwise clarificationResponse is optional
    return Yup.object({
      isClarificationRequired: Yup.boolean().required(
        t("Clarification response is required")
      ),
      clarificationResponse: Yup.string().notRequired(),
    });
  });

  const ProgramDisciplinesByLevelSchema = Yup.lazy((value) => {
    if (value == null || typeof value !== "object") {
      // if it's missing or not an object, skip validation here
      return Yup.mixed().notRequired();
    }

    // build a shape where each key maps to an array of your clarification objects
    const shape = Object.keys(value).reduce((acc, levelKey) => {
      acc[levelKey] = Yup.array().of(
        Yup.object({
          degreeName: ClarificationSchema,
          departmentName: ClarificationSchema,
          specializationName: ClarificationSchema,
          sraRecognitionStatus: ClarificationSchema,
          universityAffiliated: ClarificationSchema,
          affiliationStatus: ClarificationSchema,
        })
      );
      return acc;
    }, {});

    return Yup.object().shape(shape);
  });

  const validationSchema = Yup.object({
    typeOfCollege: Yup.string().required(
      t("Please select an option of Type of College")
    ),
    typeOfCollegeFileId: Yup.string().when("typeOfCollege", {
      is: (val) => !!val, // is: true if a college type is selected
      then: (schema) =>
        schema.required(
          t("Please select the type of college option and upload the file")
        ),
      otherwise: (schema) => schema.notRequired(),
    }),
    // 3.2 SRA Recognition (Conditional on Stand-alone + Yes)
    isSRA: Yup.string().when("typeOfCollege", {
      is: "Stand-alone Institution",
      then: (schema) =>
        schema.required(t("Please select an option for SRA Recognition")),
      otherwise: (schema) => schema.notRequired(),
    }),

    sraRecognitions: Yup.array().when(["typeOfCollege", "isSRA"], {
      is: (type, isSRA) =>
        type === "Stand-alone Institution" || isSRA === "yes",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              sraRecognition: Yup.string().required(
                t("SRA Recognition is required")
              ),
              isSRAFileId: Yup.string().required(t("File is required")),
            })
          )
          .min(1, t("At least one SRA recognition is required")),
      otherwise: (schema) => schema.notRequired(),
    }),

    // 3.3 Affiliations (Required if NOT Stand-alone)
    affiliations: Yup.array().when("typeOfCollege", {
      is: (val) => val !== "Stand-alone Institution",
      then: (schema) =>
        schema
          .of(
            Yup.object().shape({
              state: Yup.string().required(t("State is required")),
              university: Yup.string().required(t("University is required")),
              fileFileId: Yup.string().required(t("File is required")),
            })
          )
          .min(1, t("At least one affiliation is required")),
      otherwise: (schema) => schema.notRequired(),
    }),

    //3.4 Specific Type of College(Discipline)
    specTypeOfCollege: Yup.string().required(t("Please select an option")),

    // 3.5 Recognition Details (UGC)
    section2fFileId: Yup.string().when("section2f", {
      is: "yes",
      then: (s) => s.required(t("File is required for Section 2(f)")),
    }),

    section2fDate: Yup.string()
      .nullable()
      .when("section2f", {
        is: "yes",
        then: (s) => s.required(t("Date is required for Section 2(f)")),
      }),

    section12B: Yup.string().required(
      t("Please select an option for Section 12(B)")
    ),

    section12BFileId: Yup.string().when("section12B", {
      is: "yes",
      then: (s) => s.required(t("File is required for Section 12(B)")),
    }),

    section12BDate: Yup.string()
      .nullable()
      .when("section12B", {
        is: "yes",
        then: (s) => s.required(t("Date is required for Section 12(B)")),
      }),

    // 3.6 Programmes
    programmes: Yup.array()
      .of(
        Yup.object({
          level: Yup.string().required(t("Program level is required")),
          numberOfProgrammes: Yup.string()
            .required(t("Number of Programmes is required"))
            .matches(/^\d+$/, t("Only digits are allowed"))
            .test(
              t("max-10"),
              t("Max 10"),
              (val) => !val || parseInt(val) <= 10
            ),

          // Clarification for level and numberOfProgrammes
          levelClarificationResponse: Yup.string().when(
            "level_isClarificationRequired",
            {
              is: true,
              then: (s) => s.required(t("Clarification is required")),
            }
          ),
          numberOfProgrammesClarificationResponse: Yup.string().when(
            "numberOfProgrammes_isClarificationRequired",
            {
              is: true,
              then: (s) => s.required(t("Clarification is required")),
            }
          ),

          // Discipline Validation
          disciplines: Yup.array().when("numberOfProgrammes", {
            is: (val) => !!val && parseInt(val, 10) > 0,
            then: (schema) =>
              schema
                .of(
                  Yup.object({
                    // Your existing discipline schema fields...
                    degree: Yup.string().required(t("Degree is required")),
                    specialization: Yup.string().required(
                      t("Specialization is required")
                    ),
                    // ...etc.

                    // Add clarification validation for each discipline field here
                    // e.g., degreeClarificationResponse: Yup.string().when(...)
                  })
                )
                .min(1, t("At least one discipline is required")),
          }),
        })
      )
      .min(1, t("At least one programme level is required")),

    sraCompliance: Yup.object({
      recognizedPrograms: Yup.array().of(
        Yup.object({
          selectedSra: ClarificationSchema,
          recognitionDocument: ClarificationSchema,
        })
      ),
      isOffersRecognizedPrograms: ClarificationSchema,
    }),
    ugcRecognitionDetails: Yup.object({
      section2f: Yup.object({
        recognitionStatus: ClarificationSchema,
        recognitionDocument: ClarificationSchema,
        dateOfRecognition: ClarificationSchema,
      }),
      section12b: Yup.object({
        recognitionStatus: ClarificationSchema,
        recognitionDocument: ClarificationSchema,
        dateOfRecognition: ClarificationSchema,
      }),
    }),

    affiliatingUniversities: Yup.array().of(
      Yup.object({
        state: ClarificationSchema, // only runs your clarification logic
        universityName: ClarificationSchema, // same here
        affiliationLetterDocument: ClarificationSchema, // same here
      })
    ),

    totalProgramsByLevel: Yup.array().of(
      Yup.object({
        level: ClarificationSchema, // only runs your clarification logic
        numberOfPrograms: ClarificationSchema, // same here
      })
    ),

    programDisciplinesByLevel: ProgramDisciplinesByLevelSchema,

    collegeAffiliationDetails: Yup.object({
      collegeType: ClarificationSchema,
      universityAffiliationDocument: ClarificationSchema,
      collegeDiscipline: ClarificationSchema,
    }),
  });

  const formik = useFormik({
    initialValues: {
      sraCompliance: {
        recognizedPrograms: [],
        isOffersRecognizedPrograms: {},
      },
      ugcRecognitionDetails: {},
      totalProgramsByLevel: [],
      programDisciplinesByLevel: {},
      collegeAffiliationDetails: {},
      affiliatingUniversities: [],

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
      isSRAFileSize: 10,
      isSRAFileType: ".pdf",
      affiliations: "",
      affiliationsFileId: null,
      affiliations: [
        {
          state: "",
          stateClarificationResponse: "",
          university: "",
          universityClarificationResponse: "",
          fileFileId: null,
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
    validationSchema: validationSchema,

    onSubmit: (values) => {
      saveAcademicInformationData();
    },
  });

  useEffect(() => {
    if (formik.values.isSRA !== "yes") {
      setFieldValue("sraCompliance.recognizedPrograms", []);
      return;
    }

    const recognitionsCount = formik.values.sraRecognitions?.length || 0;
    const existingCount =
      formik.values.sraCompliance?.recognizedPrograms?.length || 0;

    let updated = [...formik.values.sraCompliance.recognizedPrograms];

    if (recognitionsCount > existingCount) {
      const count = recognitionsCount - existingCount;

      for (let i = 0; i < count; i++) {
        updated.push({
          selectedSra: {
            isClarificationRequired: false,
            clarificationMessage: "",
            clarificationResponse: "",
          },
          recognitionDocument: {
            isClarificationRequired: false,
            clarificationMessage: "",
            clarificationResponse: "",
          },
        });
      }
    }

    if (existingCount > recognitionsCount) {
      const count = existingCount - recognitionsCount;
      updated = updated.slice(0, existingCount - count);
    }

    setFieldValue("sraCompliance.recognizedPrograms", updated);
  }, [formik.values.isSRA, formik.values.sraRecognitions?.length]);

  useEffect(() => {
    const programDisciplinesByLevel = formik.values.programmes.reduce(
      (acc, prog) => {
        if (prog.level) {
          acc[prog.level] = prog.disciplines.map((disc) => ({
            degreeName: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
            departmentName: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
            specializationName: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
            sraRecognitionStatus: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },

            universityAffiliated: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
            affiliationStatus: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
          }));
        }

        return acc; // 🔥 REQUIRED
      },
      {}
    );

    setFieldValue("programDisciplinesByLevel", programDisciplinesByLevel);
  }, [formik.values.programmes]);

  const UpdateMeassageResponse = async () => {
    const payload = {
      sraCompliance: formik?.values?.sraCompliance,
      ugcRecognitionDetails: formik?.values?.ugcRecognitionDetails,
      academicProgramDetails: {
        totalProgramsByLevel: formik?.values?.totalProgramsByLevel,
        programDisciplinesByLevel: formik?.values?.programDisciplinesByLevel,
      },
      collegeAffiliationDetails: formik?.values?.collegeAffiliationDetails,
      affiliatingUniversities: formik?.values?.affiliatingUniversities,
    };

    try {
      if (clarificationId === undefined) {
        throw new Error("clarification ID is required");
      }
      const data = await submitStep3CollegeStatus(
        clarificationId,
        payload,
        userInfo?.instRole == "hei" ? "institution" : userInfo?.instRole,
        institutionId
      );
      onUpdate();

      setUIsUpadte("Academic details");

      notify({
        message: t(`Successfully Updated`),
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
          t("An unexpected server error occurred")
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
        throw new Error(t("Institute ID is required"));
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
                  fileId: item.fileFileId || "",
                  purpose: "affiliationLetterDocument",
                },
              })),

        ugcRecognitionDetails: {
          section2f: {
            recognitionStatus: formik.values.section2f,

            ...(formik.values.section2f === "Yes"
              ? {
                  recognitionDocument: {
                    fileId: formik.values.section2fFileFileId,
                    purpose: "section2f-recognitionDocument",
                  },
                  dateOfRecognition: formik.values.section2fDate
                    ? dayjs(formik.values.section2fDate).format("DD-MM-YYYY")
                    : "",
                }
              : { recognitionDocument: {}, dateOfRecognition: "" }),
          },
          section12b: {
            recognitionStatus: formik.values.section12B,
            ...(formik.values.section12B === "Yes"
              ? {
                  recognitionDocument: {
                    fileId: formik.values.section12BFileFileId,
                    purpose: "section12b-recognitionDocument",
                  },
                  dateOfRecognition: formik.values.section12BDate
                    ? dayjs(formik.values.section12BDate).format("DD-MM-YYYY")
                    : "",
                }
              : { recognitionDocument: {}, dateOfRecognition: "" }),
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

      notify({
        message: saveDataStep1.message || t(`Successfully Updated`),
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
          t("An unexpected server error occurred")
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

  const ugcSections = [
    {
      label: "Section 2(f) of the UGC Act",
      name: "section2f",
      showFileAndDate: true,
      label: t("section2f"),
    },
    {
      label: "Section 12B of the UGC Act",
      name: "section12B",
      label: t("section12b"),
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
      .finally(() => {});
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
          formik.setFieldValue(
            `affiliations[${index}].universityOption`,
            newData
          );
        }
      })
      .catch((err) => {})
      .finally(() => {});
  };

  const handleChangeState = (e, index) => {
    const { value } = e.target;
    setFieldValue(`affiliations[${index}].state`, value);
    if (value) {
      getUniversityOptions(value, index);
    } else {
      // Clear university options if state is cleared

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
      getAcdamicDegree
      // getsraRecognizationFirstDropdown
    );
  };

  // useEffect(() => {
  //   if (previewData?.academicInformationForClg) {
  //     handlePreData();
  //   }
  // }, [previewData]);

  useEffect(() => {
    if (previewData?.academicInformationForClg && sraFirstOption.length > 0) {
      handlePreData();
    }
  }, [previewData, sraFirstOption]);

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
        formik.setFieldError(fieldName, t("Only PDF files are allowed"));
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
          error: res?.message || t("Unexpected server error"),
        };
      }
    } catch (error) {
      console.error("Upload error:", error);

      showSnackbar(
        error?.response?.data?.message ||
          (error?.response?.status === 401
            ? t("Unauthorized. Please log in again.")
            : error?.message || t("File upload failed")),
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
  const selectedSRARecognitionOptions = useMemo(() => {
    const seen = new Set();
    if (!Array.isArray(values?.sraRecognitions)) return [];

    return values.sraRecognitions.reduce((acc, sra) => {
      if (sra?.sraRecognition && Array.isArray(sraFirstOption)) {
        const selected = sraFirstOption.find(
          (opt) => opt.value === sra.sraRecognition
        );
        if (selected && !seen.has(selected.value)) {
          acc.push({ label: selected.label, value: selected.value });
          seen.add(selected.value);
        }
      }
      return acc;
    }, []);
  }, [values?.sraRecognitions, sraFirstOption]);
  const doeotuDate =
    previewData?.basicEligibility?.establishmentInfo?.establishmentDate;
  return (
    <Box>
      {/* <FeildShower
        title="Academic Information"
        answered={answered}
        total={total}
      /> */}
      <form onSubmit={formik.handleSubmit}>
        <Container sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid size={12}>
              <Typography variant="h6">
                3.1 {t("Type_of_College")}
                {requireSpan()}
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
                      // setFieldValue("affiliations", []);
                    } else {
                      setFieldValue("isSRA", "no");
                      // setFieldValue("programmes", []);
                    }
                  }}
                  onBlur={handleBlur}
                >
                  <FormControlLabel
                    disabled={
                      !formik?.values?.collegeAffiliationDetails?.collegeType
                        ?.isClarificationRequired || status
                    }
                    value="Affiliated College"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Affiliated_College")}
                  />
                  <FormControlLabel
                    disabled={
                      !formik?.values?.collegeAffiliationDetails?.collegeType
                        ?.isClarificationRequired || status
                    }
                    value="Autonomous College"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Autonomous_College")}
                  />
                  <FormControlLabel
                    disabled={
                      !formik?.values?.collegeAffiliationDetails?.collegeType
                        ?.isClarificationRequired || status
                    }
                    value="Stand-alone Institution"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Stand_alone_Institution")}
                  />
                </RadioGroup>
                {touched?.typeOfCollege && errors?.typeOfCollege && (
                  <Typography color="error">{errors?.typeOfCollege}</Typography>
                )}

                {formik?.values?.collegeAffiliationDetails?.collegeType
                  ?.isClarificationRequired && !status ? (
                  <>
                    <Typography sx={clarificationMessageStyle}>
                      Clarification Requested:{" "}
                      {
                        formik?.values?.collegeAffiliationDetails?.collegeType
                          .clarificationMessage
                      }
                    </Typography>
                    <FormControl component="fieldset" fullWidth>
                      <TextField
                        disabled={status}
                        sx={textAreaStyle}
                        //label={t("Clarification_Message")}
                        label={t("Clarification_Message")}
                        multiline
                        rows={2}
                        name="collegeAffiliationDetails.collegeType.clarificationResponse"
                        value={
                          getIn(
                            formik.values,
                            "collegeAffiliationDetails.collegeType.clarificationResponse"
                          ) || ""
                        }
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          getIn(
                            formik.touched,
                            "collegeAffiliationDetails.collegeType.clarificationResponse"
                          ) &&
                            getIn(
                              formik.errors,
                              "collegeAffiliationDetails.collegeType.clarificationResponse"
                            )
                        )}
                        helperText={
                          getIn(
                            formik.touched,
                            "collegeAffiliationDetails.collegeType.clarificationResponse"
                          ) &&
                          getIn(
                            formik.errors,
                            "collegeAffiliationDetails.collegeType.clarificationResponse"
                          )
                        }
                      />
                    </FormControl>
                  </>
                ) : formik?.values?.collegeAffiliationDetails?.collegeType
                    ?.isClarificationRequired && status ? (
                  <CommonMessageBox
                    message={
                      formik?.values?.collegeAffiliationDetails?.collegeType
                        .clarificationMessage
                    }
                    reply={getIn(
                      formik.values,
                      "collegeAffiliationDetails.collegeType.clarificationResponse"
                    )}
                  />
                ) : null}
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
                      !formik?.values?.collegeAffiliationDetails
                        ?.universityAffiliationDocument
                        ?.isClarificationRequired || status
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
                        await formik.setFieldValue(
                          "typeOfCollegeFileId",
                          response?.data?.mediaId || ""
                        );

                        return response;
                      }
                    }}
                    maxFileSizeMB={values.typeOfCollegeFileSize}
                    fullWidth
                    fError={
                      errors?.typeOfCollegeFileId ||
                      (formik.values?.typeOfCollegeFile &&
                        !formik.values?.typeOfCollegeFileId &&
                        `Click the upload icon to upload the PDF.`)
                    }
                    onBlur={handleBlur}
                    title={"Choose a file"}
                    placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
                    mediaId={values.typeOfCollegeFileId || ""}
                    formik={formik}
                  />
                </Box>
              )}
              {formik?.values?.collegeAffiliationDetails
                ?.universityAffiliationDocument?.isClarificationRequired &&
              !status ? (
                <>
                  <Typography sx={clarificationMessageStyle}>
                    Clarification Requested:{" "}
                    {
                      formik?.values?.collegeAffiliationDetails
                        ?.universityAffiliationDocument.clarificationMessage
                    }
                  </Typography>

                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      disabled={status}
                      sx={textAreaStyle}
                      //label={t("Clarification_Message")}
                      label={t("Clarification_Message")}
                      multiline
                      rows={2}
                      name="collegeAffiliationDetails.universityAffiliationDocument.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "collegeAffiliationDetails.universityAffiliationDocument.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "collegeAffiliationDetails.universityAffiliationDocument.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "collegeAffiliationDetails.universityAffiliationDocument.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "collegeAffiliationDetails.universityAffiliationDocument.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "collegeAffiliationDetails.universityAffiliationDocument.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.collegeAffiliationDetails
                  ?.universityAffiliationDocument?.isClarificationRequired &&
                !status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.collegeAffiliationDetails
                      ?.universityAffiliationDocument.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "collegeAffiliationDetails.universityAffiliationDocument.clarificationResponse"
                  )}
                />
              ) : null}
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
              <FormControl component="fieldset">
                <RadioGroup
                  disabled={
                    !formik?.values?.sraCompliance?.isOffersRecognizedPrograms
                      ?.isClarificationRequired || status
                  }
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
                    disabled={
                      !formik?.values?.sraCompliance?.isOffersRecognizedPrograms
                        ?.isClarificationRequired || status
                    }
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Yes")}
                  />
                  <FormControlLabel
                    disabled={
                      !formik?.values?.sraCompliance?.isOffersRecognizedPrograms
                        ?.isClarificationRequired || status
                    }
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("No")}
                  />
                </RadioGroup>
                {touched.isSRA && errors.isSRA && (
                  <Typography color="error" variant="caption">
                    {errors.isSRA}
                  </Typography>
                )}
              </FormControl>

              {formik?.values?.sraCompliance?.isOffersRecognizedPrograms
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography sx={clarificationMessageStyle}>
                    Clarification Requested:{" "}
                    {
                      formik?.values?.sraCompliance?.isOffersRecognizedPrograms
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl
                    component="fieldset"
                    fullWidth
                    error={
                      getIn(
                        formik.touched,
                        `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`
                      ) &&
                      Boolean(
                        getIn(
                          formik.errors,
                          `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`
                        )
                      )
                    }
                  >
                    <TextField
                      disabled={status}
                      sx={textAreaStyle}
                      label={t("Clarification_Message")}
                      multiline
                      rows={2}
                      name="sraCompliance.isOffersRecognizedPrograms.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "sraCompliance.isOffersRecognizedPrograms.clarificationResponse"
                        ) || ""
                      }
                      onChange={(e) => {
                        setFieldValue(
                          "sraCompliance.isOffersRecognizedPrograms.clarificationResponse",
                          e.target.value
                        );
                      }}
                      error={
                        getIn(
                          formik.touched,
                          "sraCompliance.isOffersRecognizedPrograms.clarificationResponse"
                        ) &&
                        Boolean(
                          getIn(
                            formik.errors,
                            "sraCompliance.isOffersRecognizedPrograms.clarificationResponse"
                          )
                        )
                      }
                      helperText={
                        getIn(
                          formik.touched,
                          "sraCompliance.isOffersRecognizedPrograms.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "sraCompliance.isOffersRecognizedPrograms.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.sraCompliance?.isOffersRecognizedPrograms
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.sraCompliance?.isOffersRecognizedPrograms
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`
                  )}
                />
              ) : null}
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
                            <SelectDropdown
                              disabled={
                                status === true
                                  ? true
                                  : formik?.values?.sraCompliance
                                      ?.isOffersRecognizedPrograms
                                      ?.isClarificationRequired === true
                                  ? false
                                  : formik?.values?.sraCompliance
                                      ?.recognizedPrograms?.[index]?.selectedSra
                                      ?.isClarificationRequired === true
                                  ? false
                                  : true
                              }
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
                              options={sraFirstOption?.filter(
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

                            {formik?.values?.sraCompliance
                              ?.recognizedPrograms?.[index]?.selectedSra
                              ?.isClarificationRequired && !status ? (
                              <>
                                <Typography sx={clarificationMessageStyle}>
                                  Clarification Requested:{" "}
                                  {
                                    formik?.values?.sraCompliance
                                      ?.recognizedPrograms?.[index].selectedSra
                                      ?.clarificationMessage
                                  }
                                </Typography>
                                <FormControl
                                  component="fieldset"
                                  fullWidth
                                  error={
                                    getIn(
                                      formik.touched,
                                      `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`
                                    ) &&
                                    Boolean(
                                      getIn(
                                        formik.errors,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`
                                      )
                                    )
                                  }
                                >
                                  <TextField
                                    sx={textAreaStyle}
                                    label={t("Clarification_Message")}
                                    multiline
                                    rows={2} // You can adjust this number based on the desired height
                                    name={`sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`}
                                    value={
                                      getIn(
                                        formik.values,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`
                                      ) || ""
                                    }
                                    onChange={(e) => {
                                      const value = e.target.value;
                                      setFieldValue(
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
                                        value
                                      );
                                    }}
                                    error={
                                      getIn(
                                        formik.touched,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`
                                      ) &&
                                      Boolean(
                                        getIn(
                                          formik.errors,
                                          `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`
                                        )
                                      )
                                    }
                                    helperText={
                                      getIn(
                                        formik.touched,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`
                                      ) &&
                                      getIn(
                                        formik.errors,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`
                                      )
                                    }
                                  />
                                </FormControl>
                              </>
                            ) : formik?.values?.sraCompliance
                                ?.recognizedPrograms?.[index]?.selectedSra
                                ?.isClarificationRequired && status ? (
                              <CommonMessageBox
                                message={
                                  formik?.values?.sraCompliance
                                    ?.recognizedPrograms?.[index].selectedSra
                                    ?.clarificationMessage
                                }
                                reply={getIn(
                                  formik.values,
                                  `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`
                                )}
                              />
                            ) : null}
                          </Grid>
                          <Grid size={{ xs: 12, md: 6 }}>
                            <Box
                              display={"flex"}
                              alignItems="center"
                              justifyContent={"flex-start"}
                              mt={5}
                            >
                              <MuiFileUploadComponent
                                disabled={
                                  status === true
                                    ? true
                                    : formik?.values?.sraCompliance
                                        ?.isOffersRecognizedPrograms
                                        ?.isClarificationRequired === true
                                    ? false
                                    : formik?.values?.sraCompliance
                                        ?.recognizedPrograms?.[index]
                                        ?.recognitionDocument
                                        ?.isClarificationRequired === true
                                    ? false
                                    : true
                                }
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
                            </Box>
                            {formik?.values?.sraCompliance.recognizedPrograms[
                              index
                            ]?.recognitionDocument?.isClarificationRequired &&
                            !status ? (
                              <>
                                <Typography sx={clarificationMessageStyle}>
                                  Clarification Requested:{" "}
                                  {
                                    formik?.values?.sraCompliance
                                      .recognizedPrograms[index]
                                      ?.recognitionDocument
                                      ?.clarificationMessage
                                  }
                                </Typography>
                                <FormControl component="fieldset" fullWidth>
                                  <TextField
                                    sx={textAreaStyle}
                                    label={t("Clarification_Message")}
                                    name={`sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`}
                                    multiline
                                    rows={2} // You can adjust this number based on the desired height
                                    value={
                                      getIn(
                                        formik.values,
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`
                                      ) || ""
                                    }
                                    onChange={(e) => {
                                      formik.setFieldValue(
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`,
                                        e.target.value
                                      );
                                    }}
                                    error={
                                      getIn(
                                        formik.touched,
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`
                                      ) &&
                                      Boolean(
                                        getIn(
                                          formik.errors,
                                          `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`
                                        )
                                      )
                                    }
                                    helperText={
                                      getIn(
                                        formik.touched,
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`
                                      ) &&
                                      getIn(
                                        formik.errors,
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`
                                      )
                                    }
                                  />
                                </FormControl>
                              </>
                            ) : formik?.values?.sraCompliance
                                .recognizedPrograms[index]?.recognitionDocument
                                ?.isClarificationRequired && status ? (
                              <CommonMessageBox
                                message={
                                  formik?.values?.sraCompliance
                                    .recognizedPrograms[index]
                                    ?.recognitionDocument?.clarificationMessage
                                }
                                reply={getIn(
                                  formik.values,
                                  `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`
                                )}
                              />
                            ) : null}
                          </Grid>
                          {index === values?.sraRecognitions.length - 1 && (
                            <Grid
                              size={12}
                              display="flex"
                              justifyContent="center"
                              alignItems="center"
                            >
                              <Button
                                disabled={
                                  !formik?.values?.sraCompliance
                                    ?.isOffersRecognizedPrograms
                                    ?.isClarificationRequired || status
                                }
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
                                  disabled={
                                    !formik?.values?.sraCompliance
                                      ?.isOffersRecognizedPrograms
                                      ?.isClarificationRequired || status
                                  }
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
            {/* Name of the affiliating University */}
            {values?.typeOfCollege !== "Stand-alone Institution" && (
              <Grid item xs={12}>
                <Box>
                  <Typography variant="h6">
                    3.3{" "}
                    {t(
                      "Name_of_the_affiliating_University(ies)_and_the_state(s)_in_which_the_University(ies)_is_located"
                    )}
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
                            md:
                              values.affiliations.length > 1 &&
                              index === values.affiliations.length - 1
                                ? 3
                                : 4,
                          }}
                        >
                          <Typography variant="h6">{t("State")}</Typography>
                          <SelectDropdown
                            disabled={
                              !formik?.values?.affiliatingUniversities?.[index]
                                ?.state?.isClarificationRequired || status
                            }
                            fullWidth
                            label={t("select")}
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

                          {formik?.values?.affiliatingUniversities?.[index]
                            ?.state?.isClarificationRequired && !status ? (
                            <>
                              <Typography sx={clarificationMessageStyle}>
                                Clarification Requested:{" "}
                                {
                                  formik?.values?.affiliatingUniversities?.[
                                    index
                                  ]?.state?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label={t("Clarification_Message")}
                                  multiline
                                  rows={2}
                                  name={`affiliatingUniversities.[${index}].state.clarificationResponse`}
                                  value={
                                    getIn(
                                      formik.values,
                                      `affiliatingUniversities.[${index}].state.clarificationResponse`
                                    ) || ""
                                  }
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `affiliatingUniversities.[${index}].state.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `affiliatingUniversities.[${index}].state.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `affiliatingUniversities.[${index}].state.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `affiliatingUniversities.[${index}].state.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.affiliatingUniversities?.[index]
                              ?.state?.isClarificationRequired && status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.affiliatingUniversities?.[index]
                                  ?.state?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `affiliatingUniversities.[${index}].state.clarificationResponse`
                              )}
                            />
                          ) : null}
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                          <Typography variant="h6">
                            {t("University_Name")}
                          </Typography>
                          <SelectDropdown
                            disabled={
                              !formik?.values?.affiliatingUniversities?.[index]
                                ?.universityName?.isClarificationRequired ||
                              status
                            }
                            fullWidth
                            label={t("select")}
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

                          {formik?.values?.affiliatingUniversities?.[index]
                            ?.universityName?.isClarificationRequired &&
                          !status ? (
                            <>
                              <Typography sx={clarificationMessageStyle}>
                                Clarification Requested:{" "}
                                {
                                  formik?.values?.affiliatingUniversities?.[
                                    index
                                  ]?.universityName?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label={t("Clarification_Message")}
                                  multiline
                                  rows={2}
                                  name={`affiliatingUniversities.[${index}].universityName.clarificationResponse`}
                                  value={
                                    getIn(
                                      formik.values,
                                      `affiliatingUniversities.[${index}].universityName.clarificationResponse`
                                    ) || ""
                                  }
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `affiliatingUniversities.[${index}].universityName.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `affiliatingUniversities.[${index}].universityName.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `affiliatingUniversities.[${index}].universityName.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `affiliatingUniversities.[${index}].universityName.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.affiliatingUniversities?.[index]
                              ?.universityName?.isClarificationRequired &&
                            status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.affiliatingUniversities?.[index]
                                  ?.universityName?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `affiliatingUniversities.[${index}].universityName.clarificationResponse`
                              )}
                            />
                          ) : null}
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                          <Typography variant="h6">
                            {t("Latest_Affiliation_letter_to_be_uploaded")}
                          </Typography>
                          <MuiFileUploadComponent
                            name={`affiliations[${index}].file`}
                            disabled={
                              !formik?.values?.affiliatingUniversities?.[index]
                                ?.affiliationLetterDocument
                                ?.isClarificationRequired || status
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
                                  `affiliations[${index}].fileFileId`,
                                  response?.data?.mediaId || ""
                                );
                                dispatch(setUploadFileTitle(false));
                                return response;
                              }
                            }}
                            fullWidth
                            fError={
                              (touched?.affiliations?.[index]?.fileFileId &&
                                errors?.affiliations?.[index]?.fileFileId) ||
                              (values?.affiliations?.[index]?.file &&
                                !values?.affiliations?.[index]?.fileFileId &&
                                "Click the upload icon to upload the PDF.")
                            }
                            onBlur={handleBlur}
                            title="Choose File"
                            mediaId={
                              values?.affiliations?.[index]?.fileFileId || ""
                            }
                            formik={formik}
                          />

                          {formik?.values?.affiliatingUniversities?.[index]
                            ?.affiliationLetterDocument
                            ?.isClarificationRequired && !status ? (
                            <>
                              <Typography sx={clarificationMessageStyle}>
                                Clarification Requested:{" "}
                                {
                                  formik?.values?.affiliatingUniversities?.[
                                    index
                                  ]?.affiliationLetterDocument
                                    ?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label={t("Clarification_Message")}
                                  multiline
                                  rows={2}
                                  name={`affiliatingUniversities.[${index}].affiliationLetterDocument.clarificationResponse`}
                                  value={
                                    getIn(
                                      formik.values,
                                      `affiliatingUniversities.[${index}].affiliationLetterDocument.clarificationResponse`
                                    ) || ""
                                  }
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `affiliatingUniversities.[${index}].affiliationLetterDocument.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `affiliatingUniversities.[${index}].affiliationLetterDocument.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `affiliatingUniversities.[${index}].affiliationLetterDocument.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `affiliatingUniversities.[${index}].affiliationLetterDocument.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.affiliatingUniversities?.[index]
                              ?.affiliationLetterDocument
                              ?.isClarificationRequired && status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.affiliatingUniversities?.[index]
                                  ?.affiliationLetterDocument
                                  ?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `affiliatingUniversities.[${index}].affiliationLetterDocument.clarificationResponse`
                              )}
                            />
                          ) : null}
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
                3.4 {t("Specific_Type_of_College")}({t("Discipline")})
                {requireSpan()}
                <HelpTooltip title={"Somthing need to Add here"} />
              </Typography>
              <SelectDropdown
                fullWidth
                label={t("select")}
                disabled={
                  !formik?.values?.collegeAffiliationDetails?.collegeDiscipline
                    ?.isClarificationRequired || status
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
              {formik?.values?.collegeAffiliationDetails?.collegeDiscipline
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography sx={clarificationMessageStyle}>
                    Clarification Requested:{" "}
                    {
                      formik?.values?.collegeAffiliationDetails
                        ?.collegeDiscipline.clarificationMessage
                    }
                  </Typography>

                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label={t("Clarification_Message")}
                      multiline
                      rows={2}
                      name="collegeAffiliationDetails.collegeDiscipline.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "collegeAffiliationDetails.collegeDiscipline.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "collegeAffiliationDetails.collegeDiscipline.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "collegeAffiliationDetails.collegeDiscipline.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "collegeAffiliationDetails.collegeDiscipline.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "collegeAffiliationDetails.collegeDiscipline.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.collegeAffiliationDetails?.collegeDiscipline
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.collegeAffiliationDetails?.collegeDiscipline
                      .clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "collegeAffiliationDetails.collegeDiscipline.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>
            {/*3.5 Recognition Details  */}
            <Grid size={12}>
              <Typography variant="h6">
                3.5 {t("Recognition_Details")}
                {requireSpan()}
              </Typography>
            </Grid>

            {ugcSections?.map((section) => {
              const dateKey = `${section.name}Date`;
              return (
                <Grid size={{ xs: 12, md: 4 }} key={section.name}>
                  <FormControl component="fieldset">
                    <Typography variant="h6" mb={1}>
                      {section.label}
                    </Typography>

                    <RadioGroup
                      row
                      name={section.name}
                      value={values?.[section?.name] || ""}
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
                            !formik?.values?.ugcRecognitionDetails?.[
                              section.label
                            ]?.recognitionStatus?.isClarificationRequired ||
                            status
                          }
                          key={option}
                          value={option}
                          control={<Radio sx={{ color: "grey" }} />}
                          label={t(option)}
                        />
                      ))}
                    </RadioGroup>

                    {touched?.[section.name] && errors?.[section.name] && (
                      <Typography color="error" variant="caption">
                        {errors?.[section.name]}
                      </Typography>
                    )}

                    {formik?.values?.ugcRecognitionDetails?.[section.label]
                      ?.recognitionStatus?.isClarificationRequired &&
                    !status ? (
                      <>
                        <Typography sx={clarificationMessageStyle}>
                          Clarification Requested:{" "}
                          {
                            formik?.values?.ugcRecognitionDetails?.[
                              section.label
                            ]?.recognitionStatus?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label={t("Clarification_Message")}
                            multiline
                            rows={2}
                            name={`ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`}
                            value={getIn(
                              values,
                              `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`
                            )}
                            onChange={(e) =>
                              formik.setFieldValue(
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`,
                                e.target.value
                              )
                            }
                            error={Boolean(
                              getIn(
                                formik.touched,
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`
                              ) &&
                                getIn(
                                  formik.errors,
                                  `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`
                              ) &&
                              getIn(
                                formik.errors,
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.ugcRecognitionDetails?.[section.label]
                        ?.recognitionStatus?.isClarificationRequired &&
                      status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.ugcRecognitionDetails?.[section.label]
                            ?.recognitionStatus?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`
                        )}
                      />
                    ) : null}
                  </FormControl>

                  {/* Show file + date only if “Yes” */}
                  {section.showFileAndDate &&
                    values[section.name] === "Yes" && (
                      <>
                        {/* File Upload */}
                        <Box display="flex" mt={1}>
                          <MuiFileUploadComponent
                            disabled={
                              status === true
                                ? true
                                : formik?.values?.ugcRecognitionDetails?.[
                                    section.label
                                  ]?.recognitionStatus
                                    ?.isClarificationRequired === true
                                ? false
                                : formik?.values?.ugcRecognitionDetails?.[
                                    section.label
                                  ]?.recognitionDocument
                                    ?.isClarificationRequired === true
                                ? false
                                : true
                            }
                            name={`${section.name}File`}
                            value={values?.[`${section.name}File`]}
                            onClear={() => {
                              handleFileClear(`${section.name}File`);
                            }}
                            acceptedFileTypes=".pdf"
                            onFileSelect={(file, error) =>
                              handleFileSelect(
                                file,
                                error,
                                `${section.name}File`
                              )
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
                            mediaId={
                              values?.[`${section.name}FileFileId`] || ""
                            }
                            formik={formik}
                          />
                        </Box>

                        {/* Clarification on document */}
                        {formik?.values?.ugcRecognitionDetails?.[section.label]
                          ?.recognitionDocument?.isClarificationRequired &&
                        !status ? (
                          <>
                            <Typography sx={clarificationMessageStyle}>
                              Clarification Requested:{" "}
                              {
                                formik?.values?.ugcRecognitionDetails?.[
                                  section.label
                                ]?.recognitionDocument?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label={t("Clarification_Message")}
                                multiline
                                rows={2}
                                name={`ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`}
                                value={getIn(
                                  values,
                                  `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`
                                )}
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`,
                                    e.target.value
                                  )
                                }
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`
                                  ) &&
                                    getIn(
                                      formik.errors,
                                      `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`
                                    )
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`
                                  )
                                }
                              />
                            </FormControl>
                          </>
                        ) : formik?.values?.ugcRecognitionDetails?.[
                            section.label
                          ]?.recognitionDocument?.isClarificationRequired &&
                          status ? (
                          <CommonMessageBox
                            message={
                              formik?.values?.ugcRecognitionDetails?.[
                                section.label
                              ]?.recognitionDocument?.clarificationMessage
                            }
                            reply={getIn(
                              formik.values,
                              `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`
                            )}
                          />
                        ) : null}

                        {/* Date Picker */}
                        <Box>
                          {/* <TextField
                            disabled={
                              !formik?.values?.ugcRecognitionDetails?.[
                                section.label
                              ]?.dateOfRecognition?.isClarificationRequired ||
                              status
                            }
                            autoComplete="off"
                            required
                            // label="Select date (DD-MM-YYYY)"
                            label={`${t("Select_Date")} (MM-YYYY)`}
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
                            error={
                              touched?.[dateKey] && Boolean(errors?.[dateKey])
                            }
                            sx={textField}
                            fullWidth
                          /> */}

                          <DatePicker
                            disabled={
                              status === true
                                ? true
                                : formik?.values?.ugcRecognitionDetails?.[
                                    section.label
                                  ]?.recognitionStatus
                                    ?.isClarificationRequired === true
                                ? false
                                : formik?.values?.ugcRecognitionDetails?.[
                                    section.label
                                  ]?.dateOfRecognition
                                    ?.isClarificationRequired === true
                                ? false
                                : true
                            }
                            fullWidth
                            format="DD-MM-YYYY"
                            views={["year", "month", "day"]}
                            // label="Select date (DD-MM-YYYY)"
                            label={`${t("Select_Date")} (DD-MM-YYYY)`}
                            name={dateKey}
                            value={
                              values[dateKey] ? dayjs(values[dateKey]) : null
                            }
                            onChange={(value) =>
                              formik.setFieldValue(dateKey, value)
                            }
                            onBlur={() => formik.setFieldTouched(dateKey, true)}
                            minDate={
                              doeotuDate
                                ? dayjs(doeotuDate, "MM-YYYY")
                                    .add(1, "month")
                                    .startOf("month")
                                : null
                            }
                            maxDate={dayjs()}
                            slotProps={{
                              textField: {
                                required: true,
                                helperText:
                                  formik.touched?.[dateKey] &&
                                  formik.errors?.[dateKey]
                                    ? formik.errors?.[dateKey]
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

                          {/* Clarification on date */}
                          {formik?.values?.ugcRecognitionDetails?.[
                            section.label
                          ]?.dateOfRecognition?.isClarificationRequired &&
                          !status ? (
                            <>
                              <Typography sx={clarificationMessageStyle}>
                                Clarification Requested:{" "}
                                {
                                  formik?.values?.ugcRecognitionDetails?.[
                                    section.label
                                  ]?.dateOfRecognition?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label={t("Clarification_Message")}
                                  multiline
                                  rows={2}
                                  name={`ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`}
                                  value={getIn(
                                    values,
                                    `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`
                                  )}
                                  onChange={(e) =>
                                    formik.setFieldValue(
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`,
                                      e.target.value
                                    )
                                  }
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.ugcRecognitionDetails?.[
                              section.label
                            ]?.dateOfRecognition?.isClarificationRequired &&
                            status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.ugcRecognitionDetails?.[
                                  section.label
                                ]?.dateOfRecognition?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`
                              )}
                            />
                          ) : null}
                        </Box>
                      </>
                    )}
                </Grid>
              );
            })}

            {/*   3.6 Programme Details?*/}
            <Grid size={12}>
              <Typography variant="h6">
                3.6 {t("Programme_Details")} ?{requireSpan()}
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
                          <SelectDropdown
                            disabled={
                              !formik?.values?.totalProgramsByLevel?.[pIndex]?.[
                                "level"
                              ]?.isClarificationRequired || status
                            }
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

                          {formik?.values?.totalProgramsByLevel?.[pIndex]?.level
                            ?.isClarificationRequired && !status ? (
                            <>
                              <Typography sx={clarificationMessageStyle}>
                                Clarification Requested:{" "}
                                {
                                  formik?.values?.totalProgramsByLevel?.[pIndex]
                                    ?.level?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  fullWidth
                                  multiline
                                  rows={2}
                                  sx={textAreaStyle}
                                  // label="Clarification Response"
                                  label={t("Clarification_Message")}
                                  name={`totalProgramsByLevel[${pIndex}].level.clarificationResponse`}
                                  value={
                                    getIn(
                                      formik.values,
                                      `totalProgramsByLevel[${pIndex}].level.clarificationResponse`
                                    ) || ""
                                  }
                                  onChange={formik.handleChange} // or your setFieldValue, but see note below
                                  onBlur={formik.handleBlur} // important to mark touched
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `totalProgramsByLevel[${pIndex}].level.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `totalProgramsByLevel[${pIndex}].level.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `totalProgramsByLevel[${pIndex}].level.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `totalProgramsByLevel[${pIndex}].level.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.totalProgramsByLevel?.[pIndex]
                              ?.level?.isClarificationRequired && status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.totalProgramsByLevel?.[pIndex]
                                  ?.level?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `totalProgramsByLevel[${pIndex}].level.clarificationResponse`
                              )}
                            />
                          ) : null}
                        </Grid>

                        <Grid size={6}>
                          <Typography variant="subtitle1">
                            {t("Number_of_programmes")}
                          </Typography>
                          <TextField
                            disabled={
                              !formik?.values?.totalProgramsByLevel?.[pIndex]
                                ?.numberOfPrograms?.isClarificationRequired ||
                              status
                            }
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
                            onInput={(e) => {
                              const val = e.target.value.replace(/[^0-9]/g, "");
                              if (parseInt(val, 10) > 10) {
                                e.target.value = "10";
                              } else {
                                e.target.value = val;
                              }
                            }}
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
                          {formik?.values?.totalProgramsByLevel?.[pIndex]
                            ?.numberOfPrograms?.isClarificationRequired &&
                          !status ? (
                            <>
                              <Typography sx={clarificationMessageStyle}>
                                Clarification Requested:{" "}
                                {
                                  formik?.values?.totalProgramsByLevel?.[pIndex]
                                    ?.numberOfPrograms?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  // label="Clarification Response"
                                  label={t("Clarification_Message")}
                                  name={`totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`}
                                  multiline
                                  rows={2}
                                  // 1) bind the value
                                  value={
                                    getIn(
                                      formik.values,
                                      `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`
                                    ) || ""
                                  }
                                  // 2) wire up change & blur
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  // 3) show errors from touched+errors
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.totalProgramsByLevel?.[pIndex]
                              ?.numberOfPrograms?.isClarificationRequired &&
                            status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.totalProgramsByLevel?.[pIndex]
                                  ?.numberOfPrograms?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`
                              )}
                            />
                          ) : null}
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
                                        {t("List_of_programmes")} {dIndex + 1}
                                      </Typography>
                                    </Grid>

                                    {/* Degree (Select) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        {t("Degree")}
                                      </Typography>
                                      <SelectDropdown
                                        disabled={
                                          status
                                            ? true
                                            : formik?.values
                                                ?.totalProgramsByLevel?.[pIndex]
                                                ?.numberOfPrograms
                                                ?.isClarificationRequired
                                            ? false
                                            : formik?.values
                                                ?.programDisciplinesByLevel?.[
                                                prog?.level
                                              ]?.[dIndex]?.degreeName
                                                ?.isClarificationRequired
                                            ? false
                                            : true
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
                                          values?.programmes[pIndex]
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

                                      {formik?.values
                                        ?.programDisciplinesByLevel?.[
                                        prog?.level
                                      ]?.[dIndex]?.degreeName
                                        ?.isClarificationRequired && !status ? (
                                        <>
                                          <Typography
                                            sx={clarificationMessageStyle}
                                          >
                                            Clarification Requested:{" "}
                                            {
                                              formik?.values
                                                ?.programDisciplinesByLevel?.[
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
                                              label={t("Clarification_Message")}
                                              multiline
                                              rows={2} // You can adjust this number based on the desired height
                                              name={`programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`}
                                              value={
                                                getIn(
                                                  formik.values,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`
                                                ) || ""
                                              }
                                              onChange={formik.handleChange} // or your setFieldValue, but see note below
                                              onBlur={formik.handleBlur} // important to mark touched
                                              error={Boolean(
                                                getIn(
                                                  formik.touched,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`
                                                ) &&
                                                  getIn(
                                                    formik.errors,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`
                                                  )
                                              )}
                                              helperText={
                                                getIn(
                                                  formik.touched,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`
                                                ) &&
                                                getIn(
                                                  formik.errors,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`
                                                )
                                              }
                                            />
                                          </FormControl>
                                        </>
                                      ) : formik?.values
                                          ?.programDisciplinesByLevel?.[
                                          prog?.level
                                        ]?.[dIndex]?.degreeName
                                          ?.isClarificationRequired &&
                                        status ? (
                                        <CommonMessageBox
                                          message={
                                            formik?.values
                                              ?.programDisciplinesByLevel?.[
                                              prog?.level
                                            ]?.[dIndex]?.degreeName
                                              ?.clarificationMessage
                                          }
                                          reply={getIn(
                                            formik.values,
                                            `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`
                                          )}
                                        />
                                      ) : null}
                                    </Grid>
                                    {/* Specialization (Text) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 4,

                                        sm: 4,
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

                                      <TextField
                                        disabled={
                                          status
                                            ? true
                                            : formik?.values
                                                ?.totalProgramsByLevel?.[pIndex]
                                                ?.numberOfPrograms
                                                ?.isClarificationRequired
                                            ? false
                                            : formik?.values
                                                ?.programDisciplinesByLevel?.[
                                                prog?.level
                                              ]?.[dIndex]?.specializationName
                                                ?.isClarificationRequired
                                            ? false
                                            : true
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

                                      {formik?.values
                                        ?.programDisciplinesByLevel?.[
                                        prog?.level
                                      ]?.[dIndex]?.specializationName
                                        ?.isClarificationRequired && !status ? (
                                        <>
                                          <Typography
                                            sx={clarificationMessageStyle}
                                          >
                                            Clarification Requested:{" "}
                                            {
                                              formik?.values
                                                ?.programDisciplinesByLevel?.[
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
                                              label={t("Clarification_Message")}
                                              multiline
                                              rows={2} // You can adjust this number based on the desired height
                                              name={`programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`}
                                              value={
                                                getIn(
                                                  formik.values,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`
                                                ) || ""
                                              }
                                              onChange={formik.handleChange} // or your setFieldValue, but see note below
                                              onBlur={formik.handleBlur} // important to mark touched
                                              error={Boolean(
                                                getIn(
                                                  formik.touched,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`
                                                ) &&
                                                  getIn(
                                                    formik.errors,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`
                                                  )
                                              )}
                                              helperText={
                                                getIn(
                                                  formik.touched,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`
                                                ) &&
                                                getIn(
                                                  formik.errors,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`
                                                )
                                              }
                                            />
                                          </FormControl>
                                        </>
                                      ) : formik?.values
                                          ?.programDisciplinesByLevel?.[
                                          prog?.level
                                        ]?.[dIndex]?.specializationName
                                          ?.isClarificationRequired &&
                                        status ? (
                                        <CommonMessageBox
                                          message={
                                            formik?.values
                                              ?.programDisciplinesByLevel?.[
                                              prog?.level
                                            ]?.[dIndex]?.specializationName
                                              ?.clarificationMessage
                                          }
                                          reply={getIn(
                                            formik.values,
                                            `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`
                                          )}
                                        />
                                      ) : null}
                                    </Grid>

                                    {/* Department (Text) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 4,

                                        sm: 4,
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

                                      <TextField
                                        disabled={
                                          status
                                            ? true
                                            : formik?.values
                                                ?.totalProgramsByLevel?.[pIndex]
                                                ?.numberOfPrograms
                                                ?.isClarificationRequired
                                            ? false
                                            : formik?.values
                                                ?.programDisciplinesByLevel?.[
                                                prog?.level
                                              ]?.[dIndex]?.departmentName
                                                ?.isClarificationRequired
                                            ? false
                                            : true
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
                                        onBlur={handleBlur}
                                        error={
                                          Boolean(
                                            errors?.programmes?.[pIndex]
                                              ?.disciplines?.[dIndex]
                                              ?.department
                                          ) &&
                                          Boolean(
                                            touched?.programmes?.[pIndex]
                                              ?.disciplines?.[dIndex]
                                              ?.department
                                          )
                                        }
                                        helperText={
                                          touched?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]
                                            ?.department &&
                                          errors?.programmes?.[pIndex]
                                            ?.disciplines?.[dIndex]?.department
                                        }
                                        sx={textField}
                                      />

                                      {formik?.values
                                        ?.programDisciplinesByLevel?.[
                                        prog.level
                                      ]?.[dIndex]?.departmentName
                                        ?.isClarificationRequired && !status ? (
                                        <>
                                          <Typography
                                            sx={clarificationMessageStyle}
                                          >
                                            Clarification Requested:{" "}
                                            {
                                              formik?.values
                                                ?.programDisciplinesByLevel?.[
                                                prog?.level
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
                                              label={t("Clarification_Message")}
                                              multiline
                                              rows={2} // You can adjust this number based on the desired height
                                              name={`programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`}
                                              value={
                                                getIn(
                                                  formik.values,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`
                                                ) || ""
                                              }
                                              onChange={formik.handleChange} // or your setFieldValue, but see note below
                                              onBlur={formik.handleBlur} // important to mark touched
                                              error={Boolean(
                                                getIn(
                                                  formik.touched,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`
                                                ) &&
                                                  getIn(
                                                    formik.errors,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`
                                                  )
                                              )}
                                              helperText={
                                                getIn(
                                                  formik.touched,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`
                                                ) &&
                                                getIn(
                                                  formik.errors,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`
                                                )
                                              }
                                            />
                                          </FormControl>
                                        </>
                                      ) : formik?.values
                                          ?.programDisciplinesByLevel?.[
                                          prog.level
                                        ]?.[dIndex]?.departmentName
                                          ?.isClarificationRequired &&
                                        status ? (
                                        <CommonMessageBox
                                          message={
                                            formik?.values
                                              ?.programDisciplinesByLevel?.[
                                              prog?.level
                                            ]?.[dIndex]?.departmentName
                                              ?.clarificationMessage
                                          }
                                          reply={getIn(
                                            formik.values,
                                            `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`
                                          )}
                                        />
                                      ) : null}
                                    </Grid>

                                    {/*University Affliated to*/}

                                    {values.typeOfCollege !==
                                      "Stand-alone Institution" && (
                                      <Grid
                                        size={{
                                          xs: 12,
                                          md: 4,

                                          sm: 4,
                                        }}
                                      >
                                        <Typography variant="subtitle1">
                                          {t("University_affiliated_to")}
                                        </Typography>
                                        <SelectDropdown
                                          disabled={
                                            status
                                              ? true
                                              : formik?.values
                                                  ?.totalProgramsByLevel?.[
                                                  pIndex
                                                ]?.numberOfPrograms
                                                  ?.isClarificationRequired
                                              ? false
                                              : formik?.values
                                                  ?.programDisciplinesByLevel?.[
                                                  prog?.level
                                                ]?.[dIndex]
                                                  ?.universityAffiliated
                                                  ?.isClarificationRequired
                                              ? false
                                              : true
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
                                              formik.touched.programmes?.[
                                                pIndex
                                              ]?.disciplines?.[dIndex]?.[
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
                                        {formik?.values
                                          ?.programDisciplinesByLevel?.[
                                          prog?.level
                                        ]?.[dIndex]?.universityAffiliated
                                          ?.isClarificationRequired &&
                                        !status ? (
                                          <>
                                            <Typography
                                              sx={clarificationMessageStyle} // wrap long messages
                                            >
                                              Clarification Requested:{" "}
                                              {
                                                formik?.values
                                                  ?.programDisciplinesByLevel?.[
                                                  prog.level
                                                ]?.[dIndex]
                                                  ?.universityAffiliated
                                                  ?.clarificationMessage
                                              }
                                            </Typography>

                                            <FormControl
                                              component="fieldset"
                                              fullWidth
                                            >
                                              <TextField
                                                sx={textAreaStyle}
                                                label={t(
                                                  "Clarification_Message"
                                                )}
                                                multiline
                                                rows={2} // You can adjust this number based on the desired height
                                                name={`programDisciplinesByLevel.${prog.level}[${dIndex}].universityAffiliated.clarificationResponse`}
                                                value={
                                                  getIn(
                                                    formik.values,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].universityAffiliated.clarificationResponse`
                                                  ) || ""
                                                }
                                                onChange={formik.handleChange} // or your setFieldValue, but see note below
                                                onBlur={formik.handleBlur} // important to mark touched
                                                error={Boolean(
                                                  getIn(
                                                    formik.touched,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].universityAffiliated.clarificationResponse`
                                                  ) &&
                                                    getIn(
                                                      formik.errors,
                                                      `programDisciplinesByLevel.${prog.level}[${dIndex}].universityAffiliated.clarificationResponse`
                                                    )
                                                )}
                                                helperText={
                                                  getIn(
                                                    formik.touched,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].universityAffiliated.clarificationResponse`
                                                  ) &&
                                                  getIn(
                                                    formik.errors,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].universityAffiliated.clarificationResponse`
                                                  )
                                                }
                                              />
                                            </FormControl>
                                          </>
                                        ) : formik?.values
                                            ?.programDisciplinesByLevel?.[
                                            prog?.level
                                          ]?.[dIndex]?.universityAffiliated
                                            ?.isClarificationRequired &&
                                          status ? (
                                          <CommonMessageBox
                                            message={
                                              formik?.values
                                                ?.programDisciplinesByLevel?.[
                                                prog.level
                                              ]?.[dIndex]?.universityAffiliated
                                                ?.clarificationMessage
                                            }
                                            reply={getIn(
                                              formik.values,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].universityAffiliated.clarificationResponse`
                                            )}
                                          />
                                        ) : null}
                                      </Grid>
                                    )}
                                    {/* SRA Recognition (Text) */}
                                    <Grid
                                      size={{
                                        xs: 12,
                                        md: 4,
                                        sm: 4,
                                      }}
                                    >
                                      <Typography variant="subtitle1">
                                        {t("SRA_Recognition")}
                                      </Typography>
                                      <SelectDropdown
                                        disabled={
                                          status
                                            ? true
                                            : formik?.values
                                                ?.totalProgramsByLevel?.[pIndex]
                                                ?.numberOfPrograms
                                                ?.isClarificationRequired
                                            ? false
                                            : formik?.values
                                                ?.programDisciplinesByLevel?.[
                                                prog?.level
                                              ]?.[dIndex]?.sraRecognitionStatus
                                                ?.isClarificationRequired
                                            ? false
                                            : true
                                        }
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
                                        options={[
                                          {
                                            label: "Not Applicable",
                                            value: "NA",
                                          },
                                          ...selectedSRARecognitionOptions,
                                        ]}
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

                                      {formik?.values
                                        ?.programDisciplinesByLevel?.[
                                        prog.level
                                      ]?.[dIndex]?.sraRecognitionStatus
                                        ?.isClarificationRequired && !status ? (
                                        <>
                                          <Typography
                                            sx={clarificationMessageStyle}
                                          >
                                            Clarification Requested:{" "}
                                            {
                                              formik?.values
                                                ?.programDisciplinesByLevel?.[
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
                                              label={t("Clarification_Message")}
                                              multiline
                                              rows={2} // You can adjust this number based on the desired height
                                              name={`programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`}
                                              value={
                                                getIn(
                                                  formik.values,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`
                                                ) || ""
                                              }
                                              onChange={formik.handleChange} // or your setFieldValue, but see note below
                                              onBlur={formik.handleBlur} // important to mark touched
                                              error={Boolean(
                                                getIn(
                                                  formik.touched,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`
                                                ) &&
                                                  getIn(
                                                    formik.errors,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`
                                                  )
                                              )}
                                              helperText={
                                                getIn(
                                                  formik.touched,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`
                                                ) &&
                                                getIn(
                                                  formik.errors,
                                                  `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`
                                                )
                                              }
                                            />
                                          </FormControl>
                                        </>
                                      ) : formik?.values
                                          ?.programDisciplinesByLevel?.[
                                          prog.level
                                        ]?.[dIndex]?.sraRecognitionStatus
                                          ?.isClarificationRequired &&
                                        status ? (
                                        <CommonMessageBox
                                          message={
                                            formik?.values
                                              ?.programDisciplinesByLevel?.[
                                              prog.level
                                            ]?.[dIndex]?.sraRecognitionStatus
                                              ?.clarificationMessage
                                          }
                                          reply={getIn(
                                            formik.values,
                                            `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`
                                          )}
                                        />
                                      ) : null}
                                    </Grid>

                                    {/* Status of Affiliation (Select) */}
                                    {values.typeOfCollege !==
                                      "Stand-alone Institution" && (
                                      <Grid
                                        size={{
                                          xs: 12,
                                          md: 4,

                                          sm: 4,
                                        }}
                                      >
                                        <Typography variant="subtitle1">
                                          {t("Status_of_Affiliation")}
                                        </Typography>
                                        <SelectDropdown
                                          disabled={
                                            status
                                              ? true
                                              : formik?.values
                                                  ?.totalProgramsByLevel?.[
                                                  pIndex
                                                ]?.numberOfPrograms
                                                  ?.isClarificationRequired
                                              ? false
                                              : formik?.values
                                                  ?.programDisciplinesByLevel?.[
                                                  prog?.level
                                                ]?.[dIndex]?.affiliationStatus
                                                  ?.isClarificationRequired
                                              ? false
                                              : true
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
                                              formik.touched.programmes?.[
                                                pIndex
                                              ]?.disciplines?.[dIndex]?.[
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

                                        {formik?.values
                                          .programDisciplinesByLevel?.[
                                          prog?.level
                                        ]?.[dIndex]?.affiliationStatus
                                          ?.isClarificationRequired &&
                                        !status ? (
                                          <>
                                            <Typography
                                              sx={clarificationMessageStyle}
                                            >
                                              Clarification Requested:{" "}
                                              {
                                                formik?.values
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
                                                label={t(
                                                  "Clarification_Message"
                                                )}
                                                multiline
                                                rows={2} // You can adjust this number based on the desired height
                                                name={`programDisciplinesByLevel.${prog.level}[${dIndex}].affiliationStatus.clarificationResponse`}
                                                value={
                                                  getIn(
                                                    formik.values,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].affiliationStatus.clarificationResponse`
                                                  ) || ""
                                                }
                                                onChange={formik.handleChange} // or your setFieldValue, but see note below
                                                onBlur={formik.handleBlur} // important to mark touched
                                                error={Boolean(
                                                  getIn(
                                                    formik.touched,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].affiliationStatus.clarificationResponse`
                                                  ) &&
                                                    getIn(
                                                      formik.errors,
                                                      `programDisciplinesByLevel.${prog.level}[${dIndex}].affiliationStatus.clarificationResponse`
                                                    )
                                                )}
                                                helperText={
                                                  getIn(
                                                    formik.touched,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].affiliationStatus.clarificationResponse`
                                                  ) &&
                                                  getIn(
                                                    formik.errors,
                                                    `programDisciplinesByLevel.${prog.level}[${dIndex}].affiliationStatus.clarificationResponse`
                                                  )
                                                }
                                              />
                                            </FormControl>
                                          </>
                                        ) : formik?.values
                                            .programDisciplinesByLevel?.[
                                            prog?.level
                                          ]?.[dIndex]?.affiliationStatus
                                            ?.isClarificationRequired &&
                                          status ? (
                                          <CommonMessageBox
                                            message={
                                              formik?.values
                                                .programDisciplinesByLevel?.[
                                                prog.level
                                              ]?.[dIndex]?.affiliationStatus
                                                ?.clarificationMessage
                                            }
                                            reply={getIn(
                                              formik.values,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].affiliationStatus.clarificationResponse`
                                            )}
                                          />
                                        ) : null}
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
                type="submit"
                disabled={!hasClarificationMessage(summaryData) || status}
              >
                {t("Update")}
              </Button>
            </Grid>
          </Grid>
        </Container>
      </form>
    </Box>
  );
}
