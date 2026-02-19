import { useTheme } from "@emotion/react";
import Box from "@mui/material/Box";
import React, { useEffect, useMemo, useState } from "react";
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
  clarificationMessageStyle,
  styeleTextDropdwon,
  textAreaStyle,
  textField,
} from "../TextFieldStyle";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  fetchAllStates,
  getacadamicProgrammeLevel,
  getAcdamicDegree,
  getCentralMinistry,
  getsraRecognizationFirstDropdown,
  getStateMinistry,
  getUniversityByStateId,
  submitStep3UniversityStatus,
  UpdateNewFile,
  updateUniversityStep3,
  UploadFile,
} from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { useDispatch, useSelector } from "react-redux";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import { getIn, useFormik } from "formik";
import { handleAcademicInfoUni } from "../formikHelpers";
import { useAuth } from "@/context/AuthContext";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";
import * as Yup from "yup";
import { useRouter } from "next/router";
import CommonMessageBox from "../CommonMessageBox";
import { hasClarificationMessage } from "@/utils/constant";
import { useTranslation } from "react-i18next";

export default function AcademicInformation({
  previewData,
  clarificationId,
  requireToUpadte,
  onUpdate,
  setExpandedIndex,
  summaryData,
  status,
  setUIsUpadte,
}) {
  const { userInfo } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();
  const userRegId = userInfo?.family_name;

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

  const theme = useTheme();
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const [sraFirstOption, setSraFirstOption] = useState([]);
  const [levelOption, setLevelOption] = useState([]);
  const [sateOp, setSateOp] = useState([]);
  const [parentMinistryOption, setParentMinistryOption] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedSrs, setSelectedSrs] = useState([]);
  const institutionId = userInfo?.instituteId;

  const requiredFields = [
    "isSRA",
    "hasRegionalCentre",
    "section2f",
    "isUniversityministry",
    "level",
  ];

  useEffect(() => {
    if (requireToUpadte && Object.keys(requireToUpadte).length !== 0) {
      setFieldValue(
        "parentMinistryJurisdiction",
        requireToUpadte?.parentMinistryJurisdiction || {},
      );
      setFieldValue(
        "ugcRecognitionDetails",
        requireToUpadte?.ugcRecognitionDetails,
      );
      setFieldValue(
        "sraCompliance.recognizedPrograms",
        requireToUpadte?.sraCompliance?.recognizedPrograms || [],
      );

      setFieldValue(
        "sraCompliance.isOffersRecognizedPrograms",
        requireToUpadte?.sraCompliance?.isOffersRecognizedPrograms || {},
      );

      setFieldValue(
        `totalProgramsByLevel`,
        requireToUpadte?.academicProgramDetails?.totalProgramsByLevel || [],
      );
      setFieldValue(
        `programDisciplinesByLevel`,
        requireToUpadte?.academicProgramDetails?.programDisciplinesByLevel ||
          {},
      );

      setFieldValue(
        "recognizedRegionalUnitsList",
        requireToUpadte?.recognizedRegionalUnits?.recognizedRegionalUnitsList,
      );

      setFieldValue(
        "isRecognized",
        requireToUpadte?.recognizedRegionalUnits?.isRecognized,
      );
    }
  }, [requireToUpadte]);

  const ClarificationSchema = Yup.lazy((value) => {
    // if flag is true, require clarificationResponse
    if (value && value?.isClarificationRequired) {
      return Yup.object({
        isClarificationRequired: Yup.boolean().required(
          t("Must specify if Clarification is required"),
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
        t("Must specify if Clarification is required"),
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
        }),
      );
      return acc;
    }, {});

    return Yup.object().shape(shape);
  });

  const sraFileSchema = Yup.string().required(t("File is required"));

  const sraRecognitionSchema = Yup.object().shape({
    sraRecognition: Yup.string()
      .required(t("SRA Recognition is required"))
      .min(1, t("Must select a valid SRA")),
    isSRAFileId: sraFileSchema,
  });

  const campusSchema = Yup.object().shape({
    nameofcampus: Yup.string()
      .required(t("Campus name is required"))
      .min(5, t("Minimum 5 characters required"))
      .max(200, t("Maximum 200 characters allowed"))
      .matches(
        /^[A-Za-z.\-()/,'& ]+$/,
        t(
          "Only alphabets and the characters . - ( ) / , ' & space are allowed",
        ),
      ),

    uploadUGCFileId: Yup.string().required(
      t("File is required and must be a PDF"),
    ),
    country: Yup.string().required(t("Country is required")),

    state: Yup.string().when("country", {
      is: (country) => country === "yes",
      then: (schema) => schema.required(t("State is required")), // for dropdown
      otherwise: (schema) =>
        schema
          .required(t("State name is required"))
          .min(2, t("Minimum 2 characters required"))
          .max(50, t("Maximum 50 characters allowed"))
          .matches(
            /^[A-Za-z.\-()/,'& ]+$/,
            t(
              "Only alphabets and the characters . - ( ) / , ' & space are allowed",
            ),
          ),
    }),
    // .test('state-condition', 'Invalid or missing state', function (value) {
    //   const { country } = this.parent;
    //   const regex = /^[A-Za-z.\-(),\/ ]+$/;

    //   if (country === 'India') {
    //     if (!value || !value.trim()) {
    //       return this.createError({ message: 'At least one state must be selected for India' });
    //     }
    //     return true;
    //   }

    //   if (!value || value.length > 100 || !regex.test(value)) {
    //     return this.createError({
    //       message: 'Only alphabets and . - ( ) / , spaces are allowed (max 100 chars)',
    //     });
    //   }

    //   return true;
    // }
    // ),

    address: Yup.string()
      .required(t("Address is required"))
      .min(10, t("Minimum 10 characters required"))
      .max(500, t("Maximum 500 characters allowed")),
  });

  const validationSchema = Yup.object().shape({
    // 3.1 Does the university offer any programmes...
    isSRA: Yup.string().required(t("Please select an option")),

    sraRecognitions: Yup.array().when("isSRA", {
      is: "yes",
      then: (schema) =>
        schema
          .of(sraRecognitionSchema)
          .min(1, "At least one SRA recognition is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

    // 3.2 Does the university have a duly recognized...
    hasRegionalCentre: Yup.string().required(t("Please select an option")),

    // FIX: Replaced the complex `.test()` with a clean `.when()` condition.
    // This entire array is now only validated if hasRegionalCentre is 'yes'.

    campuses: Yup.array().when("hasRegionalCentre", {
      is: "yes",
      then: (schema) =>
        schema.of(campusSchema).min(1, t("At least one campus is required")),
      otherwise: (schema) => schema.notRequired(),
    }),

    // 3.3 Recognition Details
    // === Section 2(f) ===
    section2f: Yup.string().required(
      t("Please select an option for Section 2(f) of the UGC Act"),
    ),

    section2fFileId: Yup.string()
      .nullable()
      .when("section2f", {
        is: "Yes",
        then: (schema) =>
          schema.required('PDF file is required when section 2(f) is "yes"'),
        otherwise: (schema) => schema.nullable(),
      }),

    section2fDate: Yup.string()
      .nullable()
      .when("section2f", {
        is: "Yes",
        then: (schema) =>
          schema
            .required('Date is required when Section 2(f) is "yes"')
            .test(
              t("is-one-month-after"),
              t(
                "Section 2(f) date must be at least 1 month after Date of Establishment",
              ),
              function (value) {
                const { doeotuDate } = this.options.context;
                if (!doeotuDate || !value) return true;

                const establishment = dayjs(doeotuDate, "MM-YYYY").startOf(
                  "month",
                );
                const selected = dayjs(value);

                if (!selected.isValid()) return false;
                // Should be after (doeotu + 1 month - 1 day)
                return selected.isAfter(
                  establishment.add(1, "month").subtract(1, "day"),
                  "day",
                );
              },
            ),

        otherwise: (schema) => schema.nullable(),
      }),
    // === Section 12B ===
    section12B: Yup.string().required(
      t("Please select an option for Section 12(B) of the UGC Act"),
    ),
    section12BFileId: Yup.string()
      .nullable()
      .when("section12B", {
        is: "Yes",
        then: (schema) =>
          schema.required('PDF file is required when section 12(B) is "yes"'),
        otherwise: (schema) => schema.nullable(),
      }),

    section12BDate: Yup.string()
      .nullable()
      .when("section12B", {
        is: "Yes",
        then: (schema) =>
          schema
            .required('Date is required when section12B is "yes"')
            .test(
              t("is-one-month-after"),
              t(
                "Section12B date must be at least 1 month after Date of Establishment",
              ),
              function (value) {
                const { doeotuDate } = this.options.context;
                if (!doeotuDate || !value) return true;

                const establishment = dayjs(doeotuDate, "MM-YYYY").startOf(
                  "month",
                );
                const selected = dayjs(value);

                if (!selected.isValid()) return false;
                // Should be after (doeotu + 1 month - 1 day)
                return selected.isAfter(
                  establishment.add(1, "month").subtract(1, "day"),
                  "day",
                );
              },
            ),
        otherwise: (schema) => schema.nullable(),
      }),

    // === Section 3 ===
    section3: Yup.string().required(
      t("Please select an option for Section 3 of the UGC Act"),
    ),
    // FIX: Corrected the condition from 'section2fDuplicate' to 'section3'.
    section3FileId: Yup.string()
      .nullable()
      .when("section3", {
        is: "Yes",
        then: (schema) =>
          schema.required('PDF file is required when section 3 is "yes"'),
        otherwise: (schema) => schema.nullable(),
      }),
    section3Date: Yup.string()
      .nullable()
      .when("section3", {
        is: "Yes",
        then: (schema) =>
          schema
            .required('Date is required when Section3 Date is "yes"')
            .test(
              t("is-one-month-after"),
              t(
                "Section3 date must be at least 1 month after Date of Establishment",
              ),
              function (value) {
                const { doeotuDate } = this.options.context;
                if (!doeotuDate || !value) return true;

                const establishment = dayjs(doeotuDate, "MM-YYYY").startOf(
                  "month",
                );
                const selected = dayjs(value);

                if (!selected.isValid()) return false;
                // Should be after (doeotu + 1 month - 1 day)
                return selected.isAfter(
                  establishment.add(1, "month").subtract(1, "day"),
                  "day",
                );
              },
            ),
        otherwise: (schema) => schema.nullable(),
      }),

    // 3.4 Is the university direct under the purview...
    isUniversityministry: Yup.string().required(
      t("Please select if the university is under a parent Ministry/Authority"),
    ),

    isUniversitystatecentral: Yup.string().when("isUniversityministry", {
      is: "yes",
      then: (schema) => schema.required(t("Please select State or Center")),
      otherwise: (schema) => schema.notRequired(),
    }),

    nameofministry: Yup.string().when("isUniversitystatecentral", {
      is: (val) => val === "state" || val === "central",
      then: (schema) =>
        schema.required(t("Please select the name of the ministry")),
      otherwise: (schema) => schema.notRequired(),
    }),
    isministryFileId: Yup.string().when("isUniversitystatecentral", {
      is: (val) => val === "state" || val === "central",
      then: (schema) => schema.required(t("Upload proof of establishment")),
      otherwise: (schema) => schema.nullable(),
    }),

    programmes: Yup.array()
      .of(
        Yup.object().shape({
          level: Yup.string().when("numberOfProgrammes", {
            is: (val) => !!val && parseInt(val, 10) >= 1,
            then: (schema) => schema.required(t("Level is required")),
            otherwise: (schema) => schema.notRequired(),
          }),
          numberOfProgrammes: Yup.string()
            .required(t("No. of Programmes is required"))
            .matches(/^[1-9][0-9]*$/, t("Value cannot start with 0")) // Regex: starts with 1-9
            .test(
              "max-programmes",
              t("Maximum 10 programmes allowed"),
              (value) => !value || parseInt(value, 10) <= 10,
            ),

          disciplines: Yup.array().when("numberOfProgrammes", {
            is: (val) => !!val && parseInt(val, 10) >= 1,
            then: () =>
              Yup.array()
                .min(1, t("At least one discipline is required"))
                .of(
                  Yup.object().shape({
                    degree: Yup.string().required(t("Degree is required")),

                    specialization: Yup.string()
                      .required(t("Specialization is required"))
                      .min(2, t("Minimum 2 characters required"))
                      .max(100, t("Maximum 100 characters allowed"))
                      .matches(
                        /^[A-Za-z.\s]+$/,
                        t(
                          "Specialization can only contain letters, spaces, and dots",
                        ),
                      ),

                    department: Yup.string()
                      .required(t("Department is required"))
                      .min(2, t("Minimum 2 characters required"))
                      .max(100, t("Maximum 100 characters allowed"))
                      .matches(
                        /^[A-Za-z.\s]+$/,
                        t(
                          "Department can only contain letters, spaces, and dots",
                        ),
                      ),
                    sRARecognition: Yup.string().required(
                      t("SRA Recognition is required"),
                    ),
                  }),
                ),
            otherwise: () => Yup.array().notRequired(),
          }),
        }),
      )
      .min(1, t("At least one programme is required")),
    sraCompliance: Yup.object({
      recognizedPrograms: Yup.array().of(
        Yup.object({
          selectedSra: ClarificationSchema,
          recognitionDocument: ClarificationSchema,
        }),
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
      section3: Yup.object({
        recognitionStatus: ClarificationSchema,
        recognitionDocument: ClarificationSchema,
        dateOfRecognition: ClarificationSchema,
      }),
    }),

    totalProgramsByLevel: Yup.array().of(
      Yup.object({
        level: ClarificationSchema, // only runs your clarification logic
        numberOfPrograms: ClarificationSchema, // same here
      }),
    ),

    recognizedRegionalUnitsList: Yup.array().of(
      Yup.object({
        address: ClarificationSchema, // only runs your clarification logic
        approvalDocument: ClarificationSchema, // same here
        campusName: ClarificationSchema, // same here
        country: ClarificationSchema, // same here
        state: ClarificationSchema,
      }),
    ),
    isRecognized: ClarificationSchema,

    programDisciplinesByLevel: ProgramDisciplinesByLevelSchema,

    parentMinistryJurisdiction: Yup.object({
      isUnderJurisdiction: ClarificationSchema,
      jurisdictionType: ClarificationSchema,
      nameOfTheMinistry: ClarificationSchema,
      jurisdictionDocument: ClarificationSchema,
    }),
  });

  const formik = useFormik({
    initialValues: {
      isSRA: "",
      sraRecognitions: [
        {
          sraRecognition: "",
          isSRAFile: "",
          isSRAFileClarificationResponse: "",
          isSRAFileId: null,
          isSRAFileUrl: null,
          isUploadPending: false,
          sraRecognitionClarificationResponse: "",
        },
      ],
      isSRAFileSize: 10,
      isSRAFileType: ".pdf",

      sraCompliance: {
        recognizedPrograms: [],
        isOffersRecognizedPrograms: {},
      },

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

      recognizedRegionalUnitsList: [],

      ugcRecognitionDetails: {},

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
      isUniversitystatecentralClarificationResponse: "",

      nameofministry: null,
      nameofministryClarificationResponse: "",
      isministryFile: "",
      isministryFileClarificationResponse: "",
      isministryFileSize: 2,
      isministryFileId: null,
      isministryFileUrl: null,

      parentMinistryJurisdiction: {},

      programmeslevel: null,
      programmes: [
        {
          level: "",
          levelClarificationResponse: "",
          numberOfProgrammes: "",
          numberOfProgrammesClarificationResponse: "",
          disciplines: [],
        },
      ],

      department: "",
      specialization: "",
      srarecongnization: "",
      degree: "",

      totalProgramsByLevel: [],
      programDisciplinesByLevel: {},
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      saveAcademicInformationData();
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
    0,
  );
  const ugcSections = [
    {
      label: t("Section 2(f) of the UGC Act"),
      name: "section2f",
      showFileAndDate: true,
      label: t("section2f"),
    },
    {
      label: t("Section 12B of the UGC Act"),
      name: "section12B",
      showFileAndDate: true,
      label: t("section12b"),
    },
    {
      label: t("Section 3 of the UGC Act"),
      name: "section3",
      showFileAndDate: true,
      label: t("section3"),
    },
  ];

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
      sraCompliance: formik?.values?.sraCompliance,
      ugcRecognitionDetails: formik?.values?.ugcRecognitionDetails,
      parentMinistryJurisdiction: formik?.values?.parentMinistryJurisdiction,
      recognizedRegionalUnits: {
        recognizedRegionalUnitsList:
          formik?.values?.recognizedRegionalUnitsList,
        isRecognized: formik?.values?.isRecognized,
      },
      academicProgramDetails: {
        totalProgramsByLevel: formik?.values?.totalProgramsByLevel,
        programDisciplinesByLevel: formik?.values?.programDisciplinesByLevel,
      },
    };

    try {
      if (clarificationId === undefined) {
        throw new Error(t("clarification ID is required"));
      }
      const data = await submitStep3UniversityStatus(
        clarificationId,
        payload,
        userInfo?.instRole == "hei" ? "institution" : userInfo?.instRole,
        institutionId,
      );
      onUpdate?.();
      setUIsUpadte("Academic details is Update");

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

      const academicInformationForUniversity = {
        sraCompliance: {
          isOffersRecognizedPrograms: formik.values.isSRA === "yes",
          recognizedPrograms:
            formik.values.isSRA === "yes"
              ? formik.values.sraRecognitions.map((item) => ({
                  selectedSra: item.sraRecognition,
                  recognitionDocument: {
                    fileId: item.isSRAFileId || "", // uploaded file fileId
                    purpose: "recognizedProgram-recognitionDocument",
                  },
                }))
              : [],
        },

        recognizedRegionalUnits: {
          isRecognized: formik.values.hasRegionalCentre === "yes",
          recognizedRegionalUnitsList:
            formik.values.hasRegionalCentre === "yes"
              ? formik.values.campuses.map((campus) => ({
                  campusName: campus.nameofcampus || "",
                  approvalDocument: {
                    fileId: campus.uploadUGCFileId || "",
                    purpose: "approvalDocument-1",
                  },
                  country: campus.country === "yes" ? "India" : "Others",
                  state: campus.state || "",
                  address: campus.address || "",
                }))
              : [],
        },

        // ugcRecognitionDetails: {
        //   section2f: {
        //     recognitionStatus: getStatusLabel(formik.values.section2f),

        //     ...(formik.values.section2f === "Yes" && {
        //       recognitionDocument: {
        //         fileId: formik.values.section2fFileId,
        //         purpose: "section2f-recognitionDocument",
        //       },
        //       dateOfRecognition: formik.values.section2fDate
        //         ? dayjs(formik.values.section2fDate).format("DD-MM-YYYY")
        //         : "",
        //     }),
        //   },
        //   section12b: {
        //     recognitionStatus: getStatusLabel(formik.values.section12B),
        //     ...(formik.values.section12B === "Yes" && {
        //       recognitionDocument: {
        //         fileId: formik.values.section12BFileId,
        //         purpose: "section12b-recognitionDocument",
        //       },
        //       dateOfRecognition: formik.values.section12BDate
        //         ? dayjs(formik.values.section12BDate).format("DD-MM-YYYY")
        //         : "",
        //     }),
        //   },
        //   section3: {
        //     recognitionStatus: getStatusLabel(formik.values.section3),
        //     ...(formik.values.section3 === "Yes" && {
        //       recognitionDocument: {
        //         fileId: formik.values.section3FileId,
        //         purpose: "section3-recognitionDocument",
        //       },
        //       dateOfRecognition: formik.values.section3Date
        //         ? dayjs(formik.values.section3Date).format("DD-MM-YYYY")
        //         : "",
        //     }),
        //   },
        // },

        ugcRecognitionDetails: {
          section2f: {
            recognitionStatus: formik.values.section2f,

            ...(formik.values.section2f === "Yes"
              ? {
                  recognitionDocument: {
                    fileId: formik.values.section2fFileId,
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
                    fileId: formik.values.section12BFileId,
                    purpose: "section12b-recognitionDocument",
                  },
                  dateOfRecognition: formik.values.section12BDate
                    ? dayjs(formik.values.section12BDate).format("DD-MM-YYYY")
                    : "",
                }
              : { recognitionDocument: {}, dateOfRecognition: "" }),
          },
          section3: {
            recognitionStatus: formik.values.section3,
            ...(formik.values.section3 === "Yes"
              ? {
                  recognitionDocument: {
                    fileId: formik.values.section3FileId,
                    purpose: "section3-recognitionDocument",
                  },
                  dateOfRecognition: formik.values.section3Date
                    ? dayjs(formik.values.section3Date).format("DD-MM-YYYY")
                    : "",
                }
              : { recognitionDocument: {}, dateOfRecognition: "" }),
          },
        },

        parentMinistryJurisdiction: {
          isUnderJurisdiction: formik.values.isUniversityministry === "yes",
          ...(formik.values.isUniversityministry === "yes" && {
            jurisdictionType: formik.values.isUniversitystatecentral || "State",
            nameOfTheMinistry: formik.values.nameofministry || "",
            jurisdictionDocument: {
              fileId: formik.values.isministryFileId || "",
              purpose: "jurisdictionDocument",
            },
          }),
        },
        academicProgramDetails: {
          totalProgramsByLevel:
            formik.values.programmes.length > 0
              ? formik.values.programmes.every(
                  (prog) => prog.level && prog.numberOfProgrammes,
                )
                ? formik?.values?.programmes.map((prog) => ({
                    level: prog.level,
                    numberOfPrograms: prog.numberOfProgrammes,
                  }))
                : []
              : [],
          programDisciplinesByLevel: formik.values.programmes.reduce(
            (acc, prog) => {
              if (prog.level) {
                acc[prog.level] = prog.disciplines.map((disc) => ({
                  degreeName: disc.degree || "",
                  departmentName: disc.department || "",
                  specializationName: disc.specialization || "",
                  sraRecognitionStatus: disc.sRARecognition || "",
                }));
              }
              return acc;
            },
            {},
          ),
        },
      };
      const saveDataStep1 = await updateUniversityStep3(
        userRegId,
        academicInformationForUniversity,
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

      const filteredSRA = sraFirstOption?.filter((opt) =>
        values?.sraRecognitions.some((rec) => rec.sraRecognition === opt.value),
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
            t("An unexpected server error occurred")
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
    value,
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
            t("An unexpected server error occurred")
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
            t("An unexpected server error occurred")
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
            t("An unexpected server error occurred")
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

  useEffect(() => {
    getSateOptions();
  }, []);

  useEffect(() => {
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
        },
      )
      .catch((err) => {
        notify({
          message: ` ${
            err.response.data?.message ||
            err?.message ||
            t("An unexpected server error occurred")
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
      formik.setFieldValue(`${fieldName}FileId`, response?.data?.mediaId);
      formik.setFieldValue(
        `${fieldName}FileUrl`,
        MEDIA_VIEW_URL + response?.data?.previewUrl,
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
          error: res?.message || t("Unexpected server error"),
        };
      }
    } catch (error) {
      console.error("Upload error:", error);
      return {
        success: false,
        error:
          error?.response?.status === 500
            ? t("Server error (500). Please try again later.")
            : error.message === t("Network Error")
              ? t("Network error. Check your internet connection.")
              : t("Something went wrong while uploading."),
      };
    }
  };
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
            newData,
          );
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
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
      })
      .finally(() => {});
  };
  useEffect(() => {
    if (previewData) {
      if (previewData?.academicInformation)
        handleAcademicInfoUni(
          formik,
          previewData?.academicInformation,
          getUniversityOptions,
          getAcdamicDegree,
          getsraRecognizationFirstDropdown,
        );
    }
  }, [previewData]);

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
  }, [formik.values.isSRA, formik.values.sraRecognitions]);

  useEffect(() => {
    if (formik.values.hasRegionalCentre !== "yes") {
      setFieldValue("recognizedRegionalUnitsList", []);
      return;
    }
    if (formik.values.hasRegionalCentre === "yes") {
      const campuses = formik.values.campuses?.length || 0;
      const clarificationCount =
        formik.values.recognizedRegionalUnitsList?.length || 0;

      let recognizedRegionalUnitsList = [
        ...(formik.values.recognizedRegionalUnitsList || []),
      ];

      // If campuses increased -> add rows
      if (campuses > clarificationCount) {
        const count = campuses - clarificationCount;
        for (let i = 0; i < count; i++) {
          recognizedRegionalUnitsList.push({
            address: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
            approvalDocument: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
            campusName: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
            country: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
            state: {
              isClarificationRequired: false,
              clarificationMessage: "",
              clarificationResponse: "",
            },
          });
        }
      }

      // If campuses decreased -> remove extra rows
      if (clarificationCount > campuses) {
        recognizedRegionalUnitsList = recognizedRegionalUnitsList.slice(
          0,
          campuses,
        );
      }

      setFieldValue("recognizedRegionalUnitsList", recognizedRegionalUnitsList);
    }
  }, [formik.values.campuses, formik.values.hasRegionalCentre]);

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
          }));
        }

        return acc; // 🔥 REQUIRED
      },
      {},
    );

    setFieldValue("programDisciplinesByLevel", programDisciplinesByLevel);
  }, [formik.values.programmes]);

  useEffect(() => {
    const existingData = formik.values.programDisciplinesByLevel || {};

    const updatedProgramDisciplinesByLevel = formik.values.programmes.reduce(
      (acc, prog) => {
        if (prog.level) {
          // Map through disciplines and check if we already have data for this level/index
          acc[prog.level] = prog.disciplines.map((disc, index) => {
            const prevDiscData = existingData[prog.level]?.[index];

            // Use existing data if it exists, otherwise use defaults
            return {
              degreeName: prevDiscData?.degreeName || {
                isClarificationRequired: false,
                clarificationMessage: "",
                clarificationResponse: "",
              },
              departmentName: prevDiscData?.departmentName || {
                isClarificationRequired: false,
                clarificationMessage: "",
                clarificationResponse: "",
              },
              specializationName: prevDiscData?.specializationName || {
                isClarificationRequired: false,
                clarificationMessage: "",
                clarificationResponse: "",
              },
              sraRecognitionStatus: prevDiscData?.sraRecognitionStatus || {
                isClarificationRequired: false,
                clarificationMessage: "",
                clarificationResponse: "",
              },
            };
          });
        }
        return acc;
      },
      {},
    );

    // Use a shallow comparison or only update if the structure actually changed
    // to avoid unnecessary re-renders.
    setFieldValue(
      "programDisciplinesByLevel",
      updatedProgramDisciplinesByLevel,
    );
  }, [formik.values.programmes]);

  const selectedSRARecognitionOptions = useMemo(() => {
    const seen = new Set();
    if (!Array.isArray(values?.sraRecognitions)) return [];

    return values.sraRecognitions.reduce((acc, sra) => {
      if (sra?.sraRecognition && Array.isArray(sraFirstOption)) {
        const selected = sraFirstOption.find(
          (opt) => opt.value === sra.sraRecognition,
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

  const handleCountryChange = (e, index) => {
    const { value } = e.target;

    // Update the country value
    formik.setFieldValue(`campuses[${index}].country`, value);

    // Clear the state field when switching between India and Other
    formik.setFieldValue(`campuses[${index}].state`, "");
  };

  return (
    <Box>
      <form onSubmit={formik.handleSubmit}>
        <Container sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            {/* 3.1 Does the university */}
            <Grid size={12}>
              <FormControl required>
                <Typography variant="h6">
                  3.1{" "}
                  {t(
                    "Does_the_university_offer_any_programmes_recognized_by_any_other_Statutory_Regulatory_Authority",
                  )}{" "}
                  ({t("SRA")}){requireSpan()}
                </Typography>
                <RadioGroup
                  sx={{ mt: 1, color: "grey" }}
                  row
                  name="isSRA"
                  value={values.isSRA}
                  onChange={(e) =>
                    handleRadioChange(e, "sraRecognition", "isSRA", "")
                  }
                  onBlur={handleBlur}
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

                {formik?.values?.sraCompliance?.isOffersRecognizedPrograms
                  ?.isClarificationRequired && !status ? (
                  <>
                    <Typography sx={clarificationMessageStyle}>
                      Clarification Requested:{" "}
                      {
                        formik?.values?.sraCompliance
                          ?.isOffersRecognizedPrograms?.clarificationMessage
                      }
                    </Typography>
                    <FormControl
                      component="fieldset"
                      fullWidth
                      error={
                        getIn(
                          formik.touched,
                          `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
                        ) &&
                        Boolean(
                          getIn(
                            formik.errors,
                            `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
                          ),
                        )
                      }
                    >
                      <TextField
                        disabled={status}
                        sx={textAreaStyle}
                        label="clarification message"
                        multiline
                        rows={2} // You can adjust this number based on the desired height
                        name={`sraCompliance.isOffersRecognizedPrograms.clarificationResponse`}
                        value={getIn(
                          values,
                          `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
                        )}
                        onChange={(e) => {
                          const value = e.target.value;
                          setFieldValue(
                            `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
                            value,
                          );
                        }}
                        error={
                          getIn(
                            formik.touched,
                            `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
                          ) &&
                          Boolean(
                            getIn(
                              formik.errors,
                              `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
                            ),
                          )
                        }
                        helperText={
                          getIn(
                            formik.touched,
                            `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
                          ) &&
                          getIn(
                            formik.errors,
                            `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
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
                      `sraCompliance.isOffersRecognizedPrograms.clarificationResponse`,
                    )}
                  />
                ) : null}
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
                                          ?.recognizedPrograms?.[index]
                                          ?.selectedSra
                                          ?.isClarificationRequired === true
                                      ? false
                                      : true
                              }
                              fullWidth
                              label={t("select")}
                              name={`sraRecognitions[${index}].sraRecognition`}
                              value={sra?.["sraRecognition"]}
                              onChange={(e) => {
                                const value = e.target.value;
                                setFieldValue(
                                  `sraRecognitions[${index}].sraRecognition`,
                                  value,
                                );
                                const updated = [
                                  ...formik.values.sraRecognitions,
                                ];
                                const oldValue =
                                  updated[index]["sraRecognition"]; // previous srs vale
                                updated[index]["sraRecognition"] = value;

                                setSelectedSrs((prev) => {
                                  const filtered = prev.filter(
                                    (v) => v !== oldValue,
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
                                  ],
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
                                  opt.value === sra?.["sraRecognition"],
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
                                      `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
                                    ) &&
                                    Boolean(
                                      getIn(
                                        formik.errors,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
                                      ),
                                    )
                                  }
                                >
                                  <TextField
                                    disabled={status}
                                    sx={textAreaStyle}
                                    label="clarification message"
                                    multiline
                                    rows={2} // You can adjust this number based on the desired height
                                    name={`sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`}
                                    value={getIn(
                                      values,
                                      `sraCompliance.recognizedPrograms.${index}.selectedSra.clarificationResponse`,
                                    )}
                                    onChange={(e) => {
                                      const value = e.target.value;
                                      setFieldValue(
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
                                        value,
                                      );
                                    }}
                                    error={
                                      getIn(
                                        formik.touched,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
                                      ) &&
                                      Boolean(
                                        getIn(
                                          formik.errors,
                                          `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
                                        ),
                                      )
                                    }
                                    helperText={
                                      getIn(
                                        formik.touched,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
                                      ) &&
                                      getIn(
                                        formik.errors,
                                        `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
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
                                  `sraCompliance.recognizedPrograms[${index}].selectedSra.clarificationResponse`,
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
                                            ?.selectedSra
                                            ?.isClarificationRequired === true
                                        ? false
                                        : true
                                }
                                name={`sraRecognitions[${index}].isSRAFile`}
                                value={sra?.isSRAFile}
                                onClear={() => {
                                  handleFileClear(
                                    `sraRecognitions[${index}].isSRAFile`,
                                  );
                                }}
                                acceptedFileTypes={values?.isSRAFileType}
                                onFileSelect={(file, error) => {
                                  handleFileSelect(
                                    file,
                                    error,
                                    `sraRecognitions[${index}].isSRAFile`,
                                  );
                                }}
                                onUpload={async (file) => {
                                  const response = await handleUpload(
                                    file,
                                    `sraRecognitions[${index}].isSRAFile`,
                                  );
                                  if (response?.success) {
                                    handleUploadSuccess(
                                      response,
                                      `sraRecognitions[${index}].isSRAFile`,
                                    );
                                    dispatch(setUploadFileTitle(false));
                                    await formik.setFieldValue(
                                      `sraRecognitions[${index}].isSRAFileId`,
                                      response?.data?.mediaId || "",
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
                                    label="clarification message"
                                    name={`sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`}
                                    value={getIn(
                                      values,
                                      `sraCompliance.recognizedPrograms.${index}.recognitionDocument.clarificationResponse`,
                                    )}
                                    multiline
                                    rows={2} // You can adjust this number based on the desired height
                                    onChange={(e) => {
                                      formik.setFieldValue(
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`,
                                        e.target.value,
                                      );
                                    }}
                                    error={
                                      getIn(
                                        formik.touched,
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`,
                                      ) &&
                                      Boolean(
                                        getIn(
                                          formik.errors,
                                          `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`,
                                        ),
                                      )
                                    }
                                    helperText={
                                      getIn(
                                        formik.touched,
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`,
                                      ) &&
                                      getIn(
                                        formik.errors,
                                        `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`,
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
                                  `sraCompliance.recognizedPrograms[${index}].recognitionDocument.clarificationResponse`,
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
                                      prev.filter((val) => val !== removedSrs),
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
                  3.2{" "}
                  {t(
                    "Does_the_university_have_a_duly_recognized_Regional_Centre_Offshore_off_campus_multiple_campus_PG_Center",
                  )}
                  {requireSpan()}
                </Typography>
                <RadioGroup
                  row
                  name="hasRegionalCentre"
                  value={values.hasRegionalCentre}
                  onChange={(e) =>
                    handleRadioChange(
                      e,
                      "nameofcampus",
                      "hasRegionalCentre",
                      "",
                    )
                  }
                  onBlur={handleBlur}
                  sx={{ mt: 2, color: "grey" }}
                >
                  <FormControlLabel
                    disabled={
                      !formik?.values?.isRecognized?.isClarificationRequired ||
                      status
                    }
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Yes")}
                  />
                  <FormControlLabel
                    disabled={
                      !formik?.values?.isRecognized?.isClarificationRequired ||
                      status
                    }
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("No")}
                  />
                </RadioGroup>
                {touched.hasRegionalCentre && errors.hasRegionalCentre && (
                  <Typography color="error" variant="caption">
                    {errors.hasRegionalCentre}
                  </Typography>
                )}

                {/* Clarification on document */}
                {formik?.values?.isRecognized?.isClarificationRequired &&
                !status ? (
                  <>
                    <Typography sx={clarificationMessageStyle}>
                      Clarification Requested:{" "}
                      {formik?.values?.isRecognized?.clarificationMessage}
                    </Typography>
                    <FormControl component="fieldset" fullWidth>
                      <TextField
                        sx={textAreaStyle}
                        label="clarification message"
                        multiline
                        rows={2}
                        name={`isRecognized.clarificationResponse`}
                        value={getIn(
                          values,
                          `isRecognized.clarificationResponse`,
                        )}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `isRecognized.clarificationResponse`,
                            e.target.value,
                          )
                        }
                        error={Boolean(
                          getIn(
                            formik.touched,
                            `isRecognized.clarificationResponse`,
                          ) &&
                          getIn(
                            formik.errors,
                            `isRecognized.clarificationResponse`,
                          ),
                        )}
                        helperText={
                          getIn(
                            formik.touched,
                            `isRecognized.clarificationResponse`,
                          ) &&
                          getIn(
                            formik.errors,
                            `isRecognized.clarificationResponse`,
                          )
                        }
                      />
                    </FormControl>
                  </>
                ) : formik?.values?.isRecognized?.isClarificationRequired &&
                  status ? (
                  <CommonMessageBox
                    message={formik?.values?.isRecognized?.clarificationMessage}
                    reply={getIn(
                      formik.values,
                      `isRecognized.clarificationResponse`,
                    )}
                  />
                ) : null}
              </FormControl>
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

                        <TextField
                          disabled={
                            status === true
                              ? true
                              : formik?.values?.isRecognized
                                    ?.isClarificationRequired === true
                                ? false
                                : formik?.values?.recognizedRegionalUnitsList?.[
                                      index
                                    ]?.campusName?.isClarificationRequired ===
                                    true
                                  ? false
                                  : true
                          }
                          autoComplete="off"
                          fullWidth
                          label="Name of the Campus"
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

                        {/* Clarification on document */}
                        {formik?.values?.recognizedRegionalUnitsList?.[index]
                          ?.campusName?.isClarificationRequired && !status ? (
                          <>
                            <Typography sx={clarificationMessageStyle}>
                              Clarification Requested:{" "}
                              {
                                formik?.values?.recognizedRegionalUnitsList?.[
                                  index
                                ]?.campusName?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                multiline
                                rows={2}
                                name={
                                  `recognizedRegionalUnitsList`[index]
                                    ?.campusName?.clarificationResponse
                                }
                                value={getIn(
                                  values,
                                  `recognizedRegionalUnitsList.${index}.campusName.clarificationResponse`,
                                )}
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.campusName.clarificationResponse`,
                                    e.target.value,
                                  )
                                }
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.campusName.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.campusName.clarificationResponse`,
                                  ),
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.campusName.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.campusName.clarificationResponse`,
                                  )
                                }
                              />
                            </FormControl>
                          </>
                        ) : formik?.values?.recognizedRegionalUnitsList?.[index]
                            ?.campusName?.isClarificationRequired && status ? (
                          <CommonMessageBox
                            message={
                              formik?.values?.recognizedRegionalUnitsList?.[
                                index
                              ]?.approvalDocument?.clarificationMessage
                            }
                            reply={getIn(
                              formik.values,
                              `recognizedRegionalUnitsList.${[
                                index,
                              ]}.campusName.clarificationResponse`,
                            )}
                          />
                        ) : null}
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <Typography variant="h6">
                          {t(
                            "Upload_UGC_MoE_approval_letter_provision_in_the_university_act",
                          )}
                        </Typography>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="flex-start"
                          mt={1}
                        >
                          <MuiFileUploadComponent
                            disabled={
                              status === true
                                ? true
                                : formik?.values?.isRecognized
                                      ?.isClarificationRequired === true
                                  ? false
                                  : formik?.values
                                        ?.recognizedRegionalUnitsList?.[index]
                                        ?.approvalDocument
                                        ?.isClarificationRequired === true
                                    ? false
                                    : true
                            }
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
                                `campuses[${index}].uploadUGC`,
                              );
                              if (file != null) {
                                dispatch(setUploadFileTitle(true));
                              }
                            }}
                            onUpload={async (file) => {
                              const response = await handleUpload(
                                file,
                                `campuses[${index}].uploadUGC`,
                              );
                              if (response?.success) {
                                handleUploadSuccess(
                                  response,
                                  `campuses[${index}].uploadUGC`,
                                );
                                dispatch(setUploadFileTitle(false));
                                await formik.setFieldValue(
                                  `campuses[${index}].uploadUGCFileId`,
                                  response?.data?.mediaId || "",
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
                        </Box>
                        {/* Clarification on document */}
                        {formik?.values?.recognizedRegionalUnitsList?.[index]
                          ?.campusName?.isClarificationRequired && !status ? (
                          <>
                            <Typography sx={clarificationMessageStyle}>
                              Clarification Requested:{" "}
                              {
                                formik?.values?.recognizedRegionalUnitsList?.[
                                  index
                                ]?.approvalDocument?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                multiline
                                rows={2}
                                name={
                                  `recognizedRegionalUnitsList`[index]
                                    ?.approvalDocument?.clarificationResponse
                                }
                                value={getIn(
                                  values,
                                  `recognizedRegionalUnitsList.${index}.approvalDocument.clarificationResponse`,
                                )}
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.approvalDocument.clarificationResponse`,
                                    e.target.value,
                                  )
                                }
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.approvalDocument.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.approvalDocument.clarificationResponse`,
                                  ),
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.approvalDocument.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.approvalDocument.clarificationResponse`,
                                  )
                                }
                              />
                            </FormControl>
                          </>
                        ) : formik?.values?.recognizedRegionalUnitsList?.[index]
                            ?.campusName?.isClarificationRequired && status ? (
                          <CommonMessageBox
                            message={
                              formik?.values?.recognizedRegionalUnitsList?.[
                                index
                              ]?.approvalDocument?.clarificationMessage
                            }
                            reply={getIn(
                              formik.values,
                              `recognizedRegionalUnitsList.${[
                                index,
                              ]}.approvalDocument.clarificationResponse`,
                            )}
                          />
                        ) : null}
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <FormControl component="fieldset">
                          <RadioGroup
                            disabled={
                              status === true
                                ? true
                                : formik?.values?.isRecognized
                                      ?.isClarificationRequired === true
                                  ? false
                                  : formik?.values
                                        ?.recognizedRegionalUnitsList?.[index]
                                        ?.country?.isClarificationRequired ===
                                      true
                                    ? false
                                    : true
                            }
                            sx={{ color: "grey" }}
                            row
                            name={`campuses[${index}].country`}
                            value={campus.country}
                            // onChange={handleChange}
                            onChange={(e) => handleCountryChange(e, index)}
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
                              value="yes"
                              control={<Radio sx={{ color: "grey" }} />}
                              label={t("India")}
                              disabled={
                                status === true
                                  ? true
                                  : formik?.values?.isRecognized
                                        ?.isClarificationRequired === true
                                    ? false
                                    : formik?.values
                                          ?.recognizedRegionalUnitsList?.[index]
                                          ?.country?.isClarificationRequired ===
                                        true
                                      ? false
                                      : true
                              }
                            />
                            <FormControlLabel
                              disabled={
                                status === true
                                  ? true
                                  : formik?.values?.isRecognized
                                        ?.isClarificationRequired === true
                                    ? false
                                    : formik?.values
                                          ?.recognizedRegionalUnitsList?.[index]
                                          ?.country?.isClarificationRequired ===
                                        true
                                      ? false
                                      : true
                              }
                              value="no"
                              control={<Radio sx={{ color: "grey" }} />}
                              label={t("Other")}
                            />
                          </RadioGroup>
                        </FormControl>

                        {formik?.values?.recognizedRegionalUnitsList?.[index]
                          ?.country?.isClarificationRequired && !status ? (
                          <>
                            <Typography sx={clarificationMessageStyle}>
                              Clarification Requested:{" "}
                              {
                                formik?.values?.recognizedRegionalUnitsList?.[
                                  index
                                ]?.country?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                multiline
                                rows={2}
                                name={
                                  `recognizedRegionalUnitsList`[index]?.country
                                    ?.clarificationResponse
                                }
                                value={getIn(
                                  values,
                                  `recognizedRegionalUnitsList.${index}.country.clarificationResponse`,
                                )}
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.country.clarificationResponse`,
                                    e.target.value,
                                  )
                                }
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.country.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.country.clarificationResponse`,
                                  ),
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.country.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.country.clarificationResponse`,
                                  )
                                }
                              />
                            </FormControl>
                          </>
                        ) : formik?.values?.recognizedRegionalUnitsList?.[index]
                            ?.country?.isClarificationRequired && status ? (
                          <CommonMessageBox
                            message={
                              formik?.values?.recognizedRegionalUnitsList?.[
                                index
                              ]?.country?.clarificationMessage
                            }
                            reply={getIn(
                              formik.values,
                              `recognizedRegionalUnitsList.${[
                                index,
                              ]}.country.clarificationResponse`,
                            )}
                          />
                        ) : null}

                        {campus.country === "yes" ? (
                          <SelectDropdown
                            disabled={
                              status === true
                                ? true
                                : formik?.values?.isRecognized
                                      ?.isClarificationRequired === true
                                  ? false
                                  : formik?.values
                                        ?.recognizedRegionalUnitsList?.[index]
                                        ?.country?.isClarificationRequired ===
                                      true
                                    ? false
                                    : formik?.values
                                          ?.recognizedRegionalUnitsList?.[index]
                                          ?.state?.isClarificationRequired ===
                                        true
                                      ? false
                                      : true
                            }
                            fullWidth
                            label={t("select")}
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
                            disabled={
                              status === true
                                ? true
                                : formik?.values?.isRecognized
                                      ?.isClarificationRequired === true
                                  ? false
                                  : formik?.values
                                        ?.recognizedRegionalUnitsList?.[index]
                                        ?.country?.isClarificationRequired ===
                                      true
                                    ? false
                                    : formik?.values
                                          ?.recognizedRegionalUnitsList?.[index]
                                          ?.state?.isClarificationRequired ===
                                        true
                                      ? false
                                      : true
                            }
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

                        {formik?.values?.recognizedRegionalUnitsList?.[index]
                          ?.state?.isClarificationRequired && !status ? (
                          <>
                            <Typography sx={clarificationMessageStyle}>
                              Clarification Requested:{" "}
                              {
                                formik?.values?.recognizedRegionalUnitsList?.[
                                  index
                                ]?.state?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                multiline
                                rows={2}
                                name={
                                  `recognizedRegionalUnitsList`[index]?.state
                                    ?.clarificationResponse
                                }
                                value={getIn(
                                  values,
                                  `recognizedRegionalUnitsList.${index}.state.clarificationResponse`,
                                )}
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.state.clarificationResponse`,
                                    e.target.value,
                                  )
                                }
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.state.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.state.clarificationResponse`,
                                  ),
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.state.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.state.clarificationResponse`,
                                  )
                                }
                              />
                            </FormControl>
                          </>
                        ) : formik?.values?.recognizedRegionalUnitsList?.[index]
                            ?.state?.isClarificationRequired && status ? (
                          <CommonMessageBox
                            message={
                              formik?.values?.recognizedRegionalUnitsList?.[
                                index
                              ]?.state?.clarificationMessage
                            }
                            reply={getIn(
                              formik.values,
                              `recognizedRegionalUnitsList.${[
                                index,
                              ]}.state.clarificationResponse`,
                            )}
                          />
                        ) : null}
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }} mt={1.5}>
                        <Typography variant="h6">{t("Address")}</Typography>
                        <TextField
                          disabled={
                            status === true
                              ? true
                              : formik?.values?.isRecognized
                                    ?.isClarificationRequired === true
                                ? false
                                : formik?.values?.recognizedRegionalUnitsList?.[
                                      index
                                    ]?.address?.isClarificationRequired === true
                                  ? false
                                  : true
                          }
                          autoComplete="off"
                          fullWidth
                          label={t("Address")}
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
                        {formik?.values?.recognizedRegionalUnitsList?.[index]
                          ?.address?.isClarificationRequired && !status ? (
                          <>
                            <Typography sx={clarificationMessageStyle}>
                              Clarification Requested:{" "}
                              {
                                formik?.values?.recognizedRegionalUnitsList?.[
                                  index
                                ]?.address?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                multiline
                                rows={2}
                                name={
                                  `recognizedRegionalUnitsList`[index]?.address
                                    ?.clarificationResponse
                                }
                                value={getIn(
                                  values,
                                  `recognizedRegionalUnitsList.${index}.address.clarificationResponse`,
                                )}
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.address.clarificationResponse`,
                                    e.target.value,
                                  )
                                }
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.address.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.address.clarificationResponse`,
                                  ),
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.address.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `recognizedRegionalUnitsList.${[
                                      index,
                                    ]}.address.clarificationResponse`,
                                  )
                                }
                              />
                            </FormControl>
                          </>
                        ) : formik?.values?.recognizedRegionalUnitsList?.[index]
                            ?.country?.isClarificationRequired && status ? (
                          <CommonMessageBox
                            message={
                              formik?.values?.recognizedRegionalUnitsList?.[
                                index
                              ]?.address?.clarificationMessage
                            }
                            reply={getIn(
                              formik.values,
                              `recognizedRegionalUnitsList.${[
                                index,
                              ]}.address.clarificationResponse`,
                            )}
                          />
                        ) : null}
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
                            disabled={
                              !formik?.values?.isRecognized
                                ?.isClarificationRequired || status
                            }
                            variant="outlined"
                            onClick={() =>
                              handleAddCampus(setFieldValue, values)
                            }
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
                                !formik?.values?.isRecognized
                                  ?.isClarificationRequired || status
                              }
                              aria-label="remove"
                              sx={{ ml: 1 }}
                              onClick={() => handleRemoveCampus(index)}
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
              ))}

            {/*3.3 Recognition Details  */}
            <Grid size={12}>
              <Typography variant="h6">
                3.3 {t("Recognition_Details")}
                {requireSpan()}
              </Typography>
            </Grid>
            {ugcSections?.map((section) => {
              const dateKey = `${section.name}Date`;
              const basePath = `ugcRecognitionDetails.${section.label}`;
              const statusPath = `${basePath}.recognitionStatus`;
              const docPath = `${basePath}.recognitionDocument`;
              const datePath = `${basePath}.dateOfRecognition`;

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
                          `${section.name}Date`,
                        )
                      }
                      sx={{ color: "grey" }}
                    >
                      {["Yes", "No", "Not Applicable"].map((option) => (
                        <FormControlLabel
                          key={option}
                          value={option}
                          control={<Radio sx={{ color: "grey" }} />}
                          disabled={
                            !formik?.values?.ugcRecognitionDetails?.[
                              section.label
                            ]?.recognitionStatus?.isClarificationRequired ||
                            status
                          }
                          label={t(option)}
                        />
                      ))}
                    </RadioGroup>
                    {touched?.[section.name] && errors?.[section.name] && (
                      <Typography color="error" variant="caption">
                        {errors?.[section.name]}
                      </Typography>
                    )}

                    {/* Clarification on document */}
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
                            label="clarification message"
                            multiline
                            rows={2}
                            name={`ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`}
                            value={getIn(
                              values,
                              `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`,
                            )}
                            onChange={(e) =>
                              formik.setFieldValue(
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`,
                                e.target.value,
                              )
                            }
                            error={Boolean(
                              getIn(
                                formik.touched,
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`,
                              ) &&
                              getIn(
                                formik.errors,
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`,
                              ),
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`,
                              ) &&
                              getIn(
                                formik.errors,
                                `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`,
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
                          `ugcRecognitionDetails.${section.label}.recognitionStatus.clarificationResponse`,
                        )}
                      />
                    ) : null}
                  </FormControl>

                  {/* Show file + date only if “Yes” */}
                  {section?.showFileAndDate &&
                    values?.[section.name] === "Yes" && (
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
                            onFileSelect={(file, error) => {
                              handleFileSelect(
                                file,
                                error,
                                `${section.name}File`,
                              );
                            }}
                            onUpload={async (file) => {
                              const response = await handleUpload(
                                file,
                                `${section.name}File`,
                              );
                              if (response?.success) {
                                handleUploadSuccess(
                                  response,
                                  `${section.name}`,
                                );
                                await formik.setFieldValue(
                                  `${section.name}FileId`,
                                  response?.data?.mediaId || "",
                                );
                                return response;
                              }
                            }}
                            maxFileSizeMB={values.uploadUGCFileSize}
                            fullWidth
                            fError={
                              errors?.[`${section.name}FileId`] ||
                              errors?.[`${section.name}File`] ||
                              (values?.[`${section.name}File`] &&
                                !values?.[`${section.name}FileId`] &&
                                `Click the upload icon to upload the PDF.`)
                            }
                            onBlur={handleBlur}
                            title={section.label}
                            mediaId={values?.[`${section.name}FileId`] || ""}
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
                                label="clarification message"
                                multiline
                                rows={2}
                                name={`ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`}
                                value={getIn(
                                  values,
                                  `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`,
                                )}
                                onChange={(e) =>
                                  formik.setFieldValue(
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`,
                                    e.target.value,
                                  )
                                }
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`,
                                  ),
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`,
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
                              `ugcRecognitionDetails.${section.label}.recognitionDocument.clarificationResponse`,
                            )}
                          />
                        ) : null}

                        {/* Date Picker */}
                        <Box>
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
                            views={["year", "month", "day"]}
                            // label="Select date (DD-MM-YYYY)"
                            format="DD-MM-YYYY"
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
                                  formik.errors?.[dateKey],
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
                                  label="clarification message"
                                  multiline
                                  rows={2}
                                  name={`ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`}
                                  value={getIn(
                                    values,
                                    `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`,
                                  )}
                                  onChange={(e) =>
                                    formik.setFieldValue(
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`,
                                      e.target.value,
                                    )
                                  }
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`,
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`,
                                    ),
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`,
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`,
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
                                `ugcRecognitionDetails.${section.label}.dateOfRecognition.clarificationResponse`,
                              )}
                            />
                          ) : null}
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
                  "Is_the_university_direct_under_the_purview_of_the_parent_Ministry_Authority",
                )}
                {requireSpan()}
              </Typography>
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
                      setFieldValue("isministryFileId", "");
                    }
                  }}
                >
                  <FormControlLabel
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Yes")}
                    disabled={
                      !formik?.values?.parentMinistryJurisdiction
                        ?.isUnderJurisdiction?.isClarificationRequired || status
                    }
                  />
                  <FormControlLabel
                    disabled={
                      !formik?.values?.parentMinistryJurisdiction
                        ?.isUnderJurisdiction?.isClarificationRequired || status
                    }
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("No")}
                  />
                </RadioGroup>
                {touched.isUniversityministry &&
                  errors.isUniversityministry && (
                    <Typography color="error" variant="caption">
                      {errors.isUniversityministry}
                    </Typography>
                  )}

                {formik?.values?.parentMinistryJurisdiction?.isUnderJurisdiction
                  ?.isClarificationRequired && !status ? (
                  <>
                    <Typography sx={clarificationMessageStyle}>
                      Clarification Requested:{" "}
                      {
                        formik?.values?.parentMinistryJurisdiction
                          ?.isUnderJurisdiction?.clarificationMessage
                      }
                    </Typography>
                    <FormControl component="fieldset" fullWidth>
                      <TextField
                        sx={textAreaStyle}
                        label="Clarification message"
                        multiline
                        rows={2}
                        name="parentMinistryJurisdiction.isUnderJurisdiction.clarificationResponse"
                        value={
                          getIn(
                            formik.values,
                            "parentMinistryJurisdiction.isUnderJurisdiction.clarificationResponse",
                          ) || ""
                        }
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          getIn(
                            formik.touched,
                            "parentMinistryJurisdiction.isUnderJurisdiction.clarificationResponse",
                          ) &&
                          getIn(
                            formik.errors,
                            "parentMinistryJurisdiction.isUnderJurisdiction.clarificationResponse",
                          ),
                        )}
                        helperText={
                          getIn(
                            formik.touched,
                            "parentMinistryJurisdiction.isUnderJurisdiction.clarificationResponse",
                          ) &&
                          getIn(
                            formik.errors,
                            "parentMinistryJurisdiction.isUnderJurisdiction.clarificationResponse",
                          )
                        }
                      />
                    </FormControl>
                  </>
                ) : formik?.values?.parentMinistryJurisdiction
                    ?.isUnderJurisdiction?.isClarificationRequired && status ? (
                  <CommonMessageBox
                    message={
                      formik?.values?.parentMinistryJurisdiction
                        ?.isUnderJurisdiction?.clarificationMessage
                    }
                    reply={getIn(
                      formik.values,
                      "parentMinistryJurisdiction.isUnderJurisdiction.clarificationResponse",
                    )}
                  />
                ) : null}
              </FormControl>
            </Grid>

            {values.isUniversityministry === "yes" && (
              <Grid size={12}>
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
                      label={t("State")}
                      disabled={
                        status === true
                          ? true
                          : formik?.values?.parentMinistryJurisdiction
                                ?.isUnderJurisdiction
                                ?.isClarificationRequired === true
                            ? false
                            : formik?.values?.parentMinistryJurisdiction
                                  ?.jurisdictionType
                                  ?.isClarificationRequired === true
                              ? false
                              : true
                      }
                    />
                    <FormControlLabel
                      value="Central"
                      control={<Radio sx={{ color: "grey" }} />}
                      label={t("Central")}
                      disabled={
                        status === true
                          ? true
                          : formik?.values?.parentMinistryJurisdiction
                                ?.isUnderJurisdiction
                                ?.isClarificationRequired === true
                            ? false
                            : formik?.values?.parentMinistryJurisdiction
                                  ?.jurisdictionType
                                  ?.isClarificationRequired === true
                              ? false
                              : true
                      }
                    />
                  </RadioGroup>
                  {touched.isUniversitystatecentral &&
                    errors.isUniversitystatecentral && (
                      <Typography color="error" variant="caption">
                        {errors.isUniversitystatecentral}
                      </Typography>
                    )}

                  {formik?.values?.parentMinistryJurisdiction?.jurisdictionType
                    ?.isClarificationRequired && !status ? (
                    <>
                      <Typography sx={clarificationMessageStyle}>
                        Clarification Requested:{" "}
                        {
                          formik?.values?.parentMinistryJurisdiction
                            ?.jurisdictionType?.clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="Clarification message"
                          multiline
                          rows={2}
                          name="parentMinistryJurisdiction.jurisdictionType.clarificationResponse"
                          value={
                            getIn(
                              formik.values,
                              "parentMinistryJurisdiction.jurisdictionType.clarificationResponse",
                            ) || ""
                          }
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={Boolean(
                            getIn(
                              formik.touched,
                              "parentMinistryJurisdiction.jurisdictionType.clarificationResponse",
                            ) &&
                            getIn(
                              formik.errors,
                              "parentMinistryJurisdiction.jurisdictionType.clarificationResponse",
                            ),
                          )}
                          helperText={
                            getIn(
                              formik.touched,
                              "parentMinistryJurisdiction.jurisdictionType.clarificationResponse",
                            ) &&
                            getIn(
                              formik.errors,
                              "parentMinistryJurisdiction.jurisdictionType.clarificationResponse",
                            )
                          }
                        />
                      </FormControl>
                    </>
                  ) : formik?.values?.parentMinistryJurisdiction
                      ?.jurisdictionType?.isClarificationRequired && status ? (
                    <CommonMessageBox
                      message={
                        formik?.values?.parentMinistryJurisdiction
                          ?.jurisdictionType?.clarificationMessage
                      }
                      reply={getIn(
                        formik.values,
                        "parentMinistryJurisdiction.jurisdictionType.clarificationResponse",
                      )}
                    />
                  ) : null}
                </FormControl>
              </Grid>
            )}

            {["State", "Central"].includes(values.isUniversitystatecentral) && (
              <>
                <Grid size={{ xs: 12, md: 6 }}>
                  <SelectDropdown
                    disabled={
                      status === true
                        ? true
                        : formik?.values?.parentMinistryJurisdiction
                              ?.isUnderJurisdiction?.isClarificationRequired ===
                            true
                          ? false
                          : formik?.values?.parentMinistryJurisdiction
                                ?.nameOfTheMinistry?.isClarificationRequired ===
                              true
                            ? false
                            : true
                    }
                    fullWidth
                    label={t("Select")}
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

                  {formik?.values?.parentMinistryJurisdiction?.nameOfTheMinistry
                    ?.isClarificationRequired && !status ? (
                    <>
                      <Typography sx={clarificationMessageStyle}>
                        Clarification Requested:{" "}
                        {
                          formik?.values?.parentMinistryJurisdiction
                            ?.nameOfTheMinistry?.clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="Clarification message"
                          multiline
                          rows={2}
                          name="parentMinistryJurisdiction.nameOfTheMinistry.clarificationResponse"
                          value={
                            getIn(
                              formik.values,
                              "parentMinistryJurisdiction.nameOfTheMinistry.clarificationResponse",
                            ) || ""
                          }
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={Boolean(
                            getIn(
                              formik.touched,
                              "parentMinistryJurisdiction.nameOfTheMinistry.clarificationResponse",
                            ) &&
                            getIn(
                              formik.errors,
                              "parentMinistryJurisdiction.nameOfTheMinistry.clarificationResponse",
                            ),
                          )}
                          helperText={
                            getIn(
                              formik.touched,
                              "parentMinistryJurisdiction.nameOfTheMinistry.clarificationResponse",
                            ) &&
                            getIn(
                              formik.errors,
                              "parentMinistryJurisdiction.nameOfTheMinistry.clarificationResponse",
                            )
                          }
                        />
                      </FormControl>
                    </>
                  ) : formik?.values?.parentMinistryJurisdiction
                      ?.nameOfTheMinistry?.isClarificationRequired && status ? (
                    <CommonMessageBox
                      message={
                        formik?.values?.parentMinistryJurisdiction
                          ?.nameOfTheMinistry?.clarificationMessage
                      }
                      reply={getIn(
                        formik.values,
                        "parentMinistryJurisdiction.nameOfTheMinistry.clarificationResponse",
                      )}
                    />
                  ) : null}
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="flex-start"
                    mt={1}
                  >
                    <MuiFileUploadComponent
                      disabled={
                        status === true
                          ? true
                          : formik?.values?.parentMinistryJurisdiction
                                ?.isUnderJurisdiction
                                ?.isClarificationRequired === true
                            ? false
                            : formik?.values?.parentMinistryJurisdiction
                                  ?.jurisdictionDocument
                                  ?.isClarificationRequired === true
                              ? false
                              : true
                      }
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
                          "isministryFile",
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
                  </Box>

                  {formik?.values?.parentMinistryJurisdiction
                    ?.jurisdictionDocument?.isClarificationRequired &&
                  !status ? (
                    <>
                      <Typography sx={clarificationMessageStyle}>
                        Clarification Requested:{" "}
                        {
                          formik?.values?.parentMinistryJurisdiction
                            ?.jurisdictionDocument?.clarificationMessage
                        }
                      </Typography>

                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="Clarification message"
                          multiline
                          rows={2}
                          name="parentMinistryJurisdiction.jurisdictionDocument.clarificationResponse"
                          value={
                            getIn(
                              formik.values,
                              "parentMinistryJurisdiction.jurisdictionDocument.clarificationResponse",
                            ) || ""
                          }
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={Boolean(
                            getIn(
                              formik.touched,
                              "parentMinistryJurisdiction.jurisdictionDocument.clarificationResponse",
                            ) &&
                            getIn(
                              formik.errors,
                              "parentMinistryJurisdiction.jurisdictionDocument.clarificationResponse",
                            ),
                          )}
                          helperText={
                            getIn(
                              formik.touched,
                              "parentMinistryJurisdiction.jurisdictionDocument.clarificationResponse",
                            ) &&
                            getIn(
                              formik.errors,
                              "parentMinistryJurisdiction.jurisdictionDocument.clarificationResponse",
                            )
                          }
                        />
                      </FormControl>
                    </>
                  ) : formik?.values?.parentMinistryJurisdiction
                      ?.jurisdictionDocument?.isClarificationRequired &&
                    status ? (
                    <CommonMessageBox
                      message={
                        formik?.values?.parentMinistryJurisdiction
                          ?.jurisdictionDocument?.clarificationMessage
                      }
                      reply={getIn(
                        formik.values,
                        "parentMinistryJurisdiction.jurisdictionDocument.clarificationResponse",
                      )}
                    />
                  ) : null}
                </Grid>
              </>
            )}
            {/*   3.5 Programme Details?*/}
            <Grid size={12}>
              <Typography variant="h6">
                3.5 {t("Programme Details?")}
                {requireSpan()}
              </Typography>
            </Grid>
            <Grid size={12}>
              <Box sx={{ p: 1 }}>
                <Typography variant="subtitle1" pb={2}>
                  {t("Number of programmes")} ({t("level-wise")}).
                </Typography>

                {values.programmes?.map((prog, pIndex) => (
                  <Box key={`programme-${pIndex}`}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid size={5}>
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
                              e.target.value,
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
                              opt.value === prog.level,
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
                                label="Clarification Response"
                                name={`totalProgramsByLevel[${pIndex}].level.clarificationResponse`}
                                value={
                                  getIn(
                                    formik.values,
                                    `totalProgramsByLevel[${pIndex}].level.clarificationResponse`,
                                  ) || ""
                                }
                                onChange={formik.handleChange} // or your setFieldValue, but see note below
                                onBlur={formik.handleBlur} // important to mark touched
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `totalProgramsByLevel[${pIndex}].level.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `totalProgramsByLevel[${pIndex}].level.clarificationResponse`,
                                  ),
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `totalProgramsByLevel[${pIndex}].level.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `totalProgramsByLevel[${pIndex}].level.clarificationResponse`,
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
                              `totalProgramsByLevel[${pIndex}].level.clarificationResponse`,
                            )}
                          />
                        ) : null}
                      </Grid>

                      <Grid size={5}>
                        <Typography variant="subtitle1">
                          {t("No. of Programmes")}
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
                          onChange={(e) => {
                            let val = e.target.value;

                            // 1. Remove any character that is NOT a digit
                            val = val.replace(/[^0-9]/g, "");

                            // 2. Prevent leading zero: If the string starts with '0', remove it.
                            // This handles both a single '0' and cases like '05'.
                            if (val.startsWith("0")) {
                              val = val.substring(1);
                            }

                            // 3. Apply your specific business logic (max 50)
                            if (val === "") {
                              handleProgrammeChange(
                                pIndex,
                                "numberOfProgrammes",
                                "",
                                "",
                              );
                            } else if (Number(val) <= 50) {
                              handleProgrammeChange(
                                pIndex,
                                "numberOfProgrammes",
                                val,
                                "",
                              );
                            } else {
                              // If user tries to type something higher than 50, cap it at 50
                              handleProgrammeChange(
                                pIndex,
                                "numberOfProgrammes",
                                "50",
                                "",
                              );
                            }
                          }}
                          onBlur={handleBlur}
                          error={
                            Boolean(
                              errors?.programmes?.[pIndex]?.numberOfProgrammes,
                            ) &&
                            Boolean(
                              touched?.programmes?.[pIndex]?.numberOfProgrammes,
                            )
                          }
                          helperText={
                            touched?.programmes?.[pIndex]?.numberOfProgrammes &&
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
                                label="Clarification Response"
                                name={`totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`}
                                multiline
                                rows={2}
                                // 1) bind the value
                                value={
                                  getIn(
                                    formik.values,
                                    `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`,
                                  ) || ""
                                }
                                // 2) wire up change & blur
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                // 3) show errors from touched+errors
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`,
                                  ),
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`,
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`,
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
                              `totalProgramsByLevel[${pIndex}].numberOfPrograms.clarificationResponse`,
                            )}
                          />
                        ) : null}
                      </Grid>

                      {/* <Grid size={2} mt={4}>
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
                      </Grid> */}

                      {/* Discipline Section */}

                      <Grid size={12}>
                        <Box>
                          {prog.disciplines.map((d, dIndex) => (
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
                                        e.target.value,
                                      )
                                    }
                                    onBlur={handleBlur}
                                    error={
                                      Boolean(
                                        errors?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.degree,
                                      ) &&
                                      Boolean(
                                        touched?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.degree,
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
                                          dIndex,
                                        ).includes(degOpt.value) ||
                                        degOpt.value === d.degree,
                                    )}
                                    sx={styeleTextDropdwon}
                                  />

                                  {formik?.values?.programDisciplinesByLevel?.[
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
                                          label="clarification message"
                                          multiline
                                          rows={2} // You can adjust this number based on the desired height
                                          name={`programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`}
                                          value={
                                            getIn(
                                              formik.values,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`,
                                            ) || ""
                                          }
                                          onChange={formik.handleChange} // or your setFieldValue, but see note below
                                          onBlur={formik.handleBlur} // important to mark touched
                                          error={Boolean(
                                            getIn(
                                              formik.touched,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`,
                                            ) &&
                                            getIn(
                                              formik.errors,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`,
                                            ),
                                          )}
                                          helperText={
                                            getIn(
                                              formik.touched,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`,
                                            ) &&
                                            getIn(
                                              formik.errors,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`,
                                            )
                                          }
                                        />
                                      </FormControl>
                                    </>
                                  ) : formik?.values
                                      ?.programDisciplinesByLevel?.[
                                      prog?.level
                                    ]?.[dIndex]?.degreeName
                                      ?.isClarificationRequired && status ? (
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
                                        `programDisciplinesByLevel.${prog.level}[${dIndex}].degreeName.clarificationResponse`,
                                      )}
                                    />
                                  ) : null}
                                </Grid>
                                {/* Specialization (Text) */}
                                <Grid
                                  size={{
                                    xs: 12,
                                    md: 4,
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
                                        e.target.value,
                                      )
                                    }
                                    onBlur={handleBlur}
                                    error={
                                      Boolean(
                                        errors?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.specialization,
                                      ) &&
                                      Boolean(
                                        touched?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.specialization,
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

                                  {formik?.values?.programDisciplinesByLevel?.[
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
                                          label="clarification message"
                                          multiline
                                          rows={2} // You can adjust this number based on the desired height
                                          name={`programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`}
                                          value={
                                            getIn(
                                              formik.values,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`,
                                            ) || ""
                                          }
                                          onChange={formik.handleChange} // or your setFieldValue, but see note below
                                          onBlur={formik.handleBlur} // important to mark touched
                                          error={Boolean(
                                            getIn(
                                              formik.touched,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`,
                                            ) &&
                                            getIn(
                                              formik.errors,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`,
                                            ),
                                          )}
                                          helperText={
                                            getIn(
                                              formik.touched,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`,
                                            ) &&
                                            getIn(
                                              formik.errors,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`,
                                            )
                                          }
                                        />
                                      </FormControl>
                                    </>
                                  ) : formik?.values
                                      ?.programDisciplinesByLevel?.[
                                      prog?.level
                                    ]?.[dIndex]?.specializationName
                                      ?.isClarificationRequired && status ? (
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
                                        `programDisciplinesByLevel.${prog.level}[${dIndex}].specializationName.clarificationResponse`,
                                      )}
                                    />
                                  ) : null}
                                </Grid>

                                {/* Department (Text) */}
                                <Grid
                                  size={{
                                    xs: 12,
                                    md: 4,
                                  }}
                                >
                                  <Typography variant="subtitle1">
                                    {t("Department")}{" "}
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
                                        e.target.value,
                                      )
                                    }
                                    onBlur={handleBlur}
                                    error={
                                      Boolean(
                                        errors?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.department,
                                      ) &&
                                      Boolean(
                                        touched?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]?.department,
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

                                  {formik?.values?.programDisciplinesByLevel?.[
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
                                          label="clarification message"
                                          multiline
                                          rows={2} // You can adjust this number based on the desired height
                                          name={`programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`}
                                          value={
                                            getIn(
                                              formik.values,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`,
                                            ) || ""
                                          }
                                          onChange={formik.handleChange} // or your setFieldValue, but see note below
                                          onBlur={formik.handleBlur} // important to mark touched
                                          error={Boolean(
                                            getIn(
                                              formik.touched,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`,
                                            ) &&
                                            getIn(
                                              formik.errors,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`,
                                            ),
                                          )}
                                          helperText={
                                            getIn(
                                              formik.touched,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`,
                                            ) &&
                                            getIn(
                                              formik.errors,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`,
                                            )
                                          }
                                        />
                                      </FormControl>
                                    </>
                                  ) : formik?.values
                                      ?.programDisciplinesByLevel?.[
                                      prog.level
                                    ]?.[dIndex]?.departmentName
                                      ?.isClarificationRequired && status ? (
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
                                        `programDisciplinesByLevel.${prog.level}[${dIndex}].departmentName.clarificationResponse`,
                                      )}
                                    />
                                  ) : null}
                                </Grid>
                                <Grid
                                  size={{
                                    xs: 12,
                                    md: 4,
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
                                        e.target.value,
                                      )
                                    }
                                    onBlur={handleBlur}
                                    error={
                                      Boolean(
                                        errors?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.sRARecognition,
                                      ) &&
                                      Boolean(
                                        touched?.programmes?.[pIndex]
                                          ?.disciplines?.[dIndex]
                                          ?.sRARecognition,
                                      )
                                    }
                                    helperText={
                                      touched?.programmes?.[pIndex]
                                        ?.disciplines?.[dIndex]
                                        ?.sRARecognition &&
                                      errors?.programmes?.[pIndex]
                                        ?.disciplines?.[dIndex]?.sRARecognition
                                    }
                                    options={[
                                      {
                                        label: "Not Applicable",
                                        value: "NA",
                                      },
                                      ...selectedSRARecognitionOptions,
                                    ]}
                                    // options={
                                    //   values?.programmes[pIndex]
                                    //     .SRARecognitionOptions || []
                                    // }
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

                                  {formik?.values?.programDisciplinesByLevel?.[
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
                                          label="clarification message"
                                          multiline
                                          rows={2} // You can adjust this number based on the desired height
                                          name={`programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`}
                                          value={
                                            getIn(
                                              formik.values,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`,
                                            ) || ""
                                          }
                                          onChange={formik.handleChange} // or your setFieldValue, but see note below
                                          onBlur={formik.handleBlur} // important to mark touched
                                          error={Boolean(
                                            getIn(
                                              formik.touched,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`,
                                            ) &&
                                            getIn(
                                              formik.errors,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`,
                                            ),
                                          )}
                                          helperText={
                                            getIn(
                                              formik.touched,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`,
                                            ) &&
                                            getIn(
                                              formik.errors,
                                              `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`,
                                            )
                                          }
                                        />
                                      </FormControl>
                                    </>
                                  ) : formik?.values
                                      ?.programDisciplinesByLevel?.[
                                      prog.level
                                    ]?.[dIndex]?.sraRecognitionStatus
                                      ?.isClarificationRequired && status ? (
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
                                        `programDisciplinesByLevel.${prog.level}[${dIndex}].sraRecognitionStatus.clarificationResponse`,
                                      )}
                                    />
                                  ) : null}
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
