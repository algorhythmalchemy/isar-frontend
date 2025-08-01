import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import HelpTooltip from "../HelpToolTip";
import {
  styeleTextDropdwon,
  textAreaStyle,
  textField,
} from "../TextFieldStyle";
import MuiFileUploadComponent from "@/components/FileUpload/MuiFileUploadComponent";
import SelectDropdown from "@/components/SelectDropdown";
import InputAdornment from "@mui/material/InputAdornment";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import { DatePicker } from "@mui/x-date-pickers";
import FeildShower from "../FeildShower";
import {
  fetchAllStates,
  fetchDistrictByStateId,
  getDisciplineUniversity,
  getEstablishUniFetchAll,
  getSpecialStatus,
  getUniversityGenderType,
  getUniversityManagementTypes,
  submitCollegeStep2,
  submitStep2UniversityStatus,
  UpdateNewFile,
  updateUniversityStep2,
  UploadFile,
} from "@/lib/axiosApiServices";

// icon
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import { fallbackSchema, maxDate, maxYear, minYear } from "./validationSchemas";
import { useDispatch, useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { setUploadFileTitle } from "@/store/universityBasicEligibilitySlice";
import { getIn, useFormik } from "formik";
import {
  handleGeneralInfo,
  setBasicDetailsUni,
  handleGeneralInfoUni,
} from "../formikHelpers";
import Button from "@mui/material/Button";
import { useAuth } from "@/context/AuthContext";
import dayjs from "dayjs";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";
import * as Yup from "yup";
import { useRouter } from "next/router";
import CommonMessageBox from "../CommonMessageBox";
import { validationSchema } from "./GeneralvalidationUniversity";
import { useTranslation } from "react-i18next";

function hasClarificationMessage(fieldsArray) {
  if (!Array.isArray(fieldsArray)) {
    console.warn("Expected an array, got:", fieldsArray);
    return false;
  }

  return fieldsArray.some(
    (item) =>
      typeof item.clarificationMessage === "string" &&
      item.clarificationMessage.trim() !== ""
  );
}

export default function GeneralInformation({
  previewData,
  clarificationId,
  requireToUpadte,
  onUpdate,
  setExpandedIndex,
  summaryData,
  status,
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const router = useRouter();

  const userRegId = userInfo?.family_name;
  const institutionId = userInfo?.instituteId;

  useEffect(() => {
    if (!router.isReady) return;

    const attemptScroll = () => {
      const rawHash = window.location.hash;
      if (!rawHash) return;

      const hash = rawHash.substring(1); // remove #

      const match = summaryData.find((item) => item?.fieldId == hash);
      if (match) {
        setExpandedIndex(1);
      }

      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    };

    attemptScroll();
  }, [router.isReady, router.asPath]);

  // 1️⃣ Define all dropdown states
  const [UniversityActoptions, setUniversityActOptions] = useState([]);
  const [sateOp, setSateOp] = useState([]);
  const [districtOp, setDistrictOp] = useState([]);
  const [specialStatus, setSpecialStatus] = useState([]);
  const [UniversityManagementoptions, setUniversityManagementoptions] =
    useState([]);
  const [genderTypeforUniversity, setGenderTypeforUniversity] = useState([]);
  const [programTypesforUniversity, setProgramTypesforUniversity] = useState(
    []
  );
  const [dropdownLoading, setDropdownLoading] = useState(false); // optional loading state
  const instituteDetails = useSelector(
    (state) => state.institute.instituteDetails
  );
  const requiredFields = [
    "universityName",
    "aisheCertificate",
    "addressLine1",
    "location",
    "website",
    "instiHeadName",
    "iqacName",
    "natureOfUniversityAct",
    "natureByManagement",
    "genderSpecific",
    "previouslyAccredited",
    "minorityStatus",
    "typeOfUniversity",
    "specificType",
    "totalStudents",
    "previouslyAccredited",
  ];

  useEffect(() => {
    if (requireToUpadte && Object.keys(requireToUpadte).length !== 0) {
      setFieldValue(
        "institutionDetails",
        requireToUpadte?.institutionDetails || {}
      );
      setFieldValue(
        "communicationDetails",
        requireToUpadte?.communicationDetails || {}
      );
      setFieldValue("studentEnrollment", requireToUpadte?.studentEnrollment);

      setFieldValue(
        "accreditationRecords",
        requireToUpadte?.previousAccreditation?.accreditationRecords
      );
      setFieldValue("classification", requireToUpadte?.classification);
      setFieldValue(
        "qualityAssuranceDetails",
        requireToUpadte?.qualityAssuranceDetails
      );
      setFieldValue("minorityStatusObj", requireToUpadte?.minorityStatus);
    }
  }, [requireToUpadte]);

  const ClarificationSchema = Yup.lazy((value) => {
    // if flag is true, require clarificationResponse
    if (value && value?.isClarificationRequired) {
      return Yup.object({
        isClarificationRequired: Yup.boolean().required(
          "Must specify if Clarification is required"
        ),
        clarificationResponse: Yup.string().required(
          "Must specify if Clarification is required"
        ),
      });
    }

    // otherwise clarificationResponse is optional
    return Yup.object({
      isClarificationRequired: Yup.boolean().required(
        "Must specify if Clarification is required"
      ),
      clarificationResponse: Yup.string().notRequired(),
    });
  });

  // const validationSchema = Yup.object({
  //   institutionDetails: Yup.object({
  //     name: ClarificationSchema,
  //     aisheCertificateDocument: ClarificationSchema,
  //     addressLine1: ClarificationSchema,
  //     // addressLine2: ClarificationSchema,
  //     townOrCity: ClarificationSchema,
  //     district: ClarificationSchema,
  //     state: ClarificationSchema,
  //     pincode: ClarificationSchema,
  //     locationType: ClarificationSchema,
  //     websiteUrl: ClarificationSchema,
  //   }),
  //   qualityAssuranceDetails: Yup.object({
  //     iqacDirectorName: ClarificationSchema,
  //     directorDesignation: ClarificationSchema,
  //     primaryMobileNumber: ClarificationSchema,
  //     alternateMobileNumber: ClarificationSchema,
  //     officialEmailId: ClarificationSchema,
  //     alternateEmailId: ClarificationSchema,
  //   }),

  //   communicationDetails: Yup.object({
  //     headOfInstitution: ClarificationSchema,
  //     headDesignation: ClarificationSchema,
  //     // alternateMobileNumber: ClarificationSchema,
  //     // alternateEmailId: ClarificationSchema,
  //   }),

  //   classification: Yup.object({
  //     natureByAct: ClarificationSchema,
  //     specialStatus: ClarificationSchema,
  //     natureByManagement: ClarificationSchema,

  //     genderClassification: ClarificationSchema,
  //     type: ClarificationSchema,
  //     discipline: ClarificationSchema,
  //   }),

  //   minorityStatusObj: Yup.object({
  //     minorityCertificateDocument: ClarificationSchema,
  //   }),

  //   studentEnrollment: Yup.object({
  //     male: ClarificationSchema,
  //     female: ClarificationSchema,
  //     transgender: ClarificationSchema,
  //     total: ClarificationSchema,
  //   }),

  //   accreditationRecords: Yup.array().of(
  //     Yup.object({
  //       cycle: ClarificationSchema, // only runs your clarification logic
  //       grade: ClarificationSchema, // same here
  //       cgpa: ClarificationSchema, // same here
  //       declarationDate: ClarificationSchema, // same here
  //     })
  //   ),
  // });

  const formik = useFormik({
    initialValues: {
      institutionDetails: {},
      communicationDetails: {},
      qualityAssuranceDetails: {},
      classification: {},
      minorityStatusObj: {},
      studentEnrollment: {},
      accreditationRecords: [],

      universityName: "",
      universityNameClarificationResponse: "",
      aisheId: "", // disabled field
      aisheCertificate: null,
      aisheCertificateClarificationResponse: "",
      aisheCertificateFileSize: 2,
      aisheCertificateFileType: ".pdf",
      aisheCertificateFileId: null,
      aisheCertificateFileUrl: null,
      addressLine1: "",
      addressLine1ClarificationResponse: "",
      addressLine2: "",
      addressLine2ClarificationResponse: "",
      state: "",
      stateClarificationResponse: "",
      district: "",
      districtClarificationResponse: "",
      city: "",
      cityClarificationResponse: "",
      pincode: "",
      pincodeClarificationResponse: "",
      location: "",
      locationClarificationResponse: "",
      // 2.6
      instiHeadName: "",
      instiHeadNameClarificationResponse: "",
      instiDesignation: "",
      instiDesignationClarificationResponse: "",
      instiRegisteredMobile: "", // disabled field
      instiAlternateMobile: "",
      instiAlternateMobileClarificationResponse: "",
      instiRegisteredEmail: "", // disabled field
      instiAlternateEmail: "",
      instiAlternateEmailClarificationResponse: "",

      iqacName: "",
      iqacNameClarificationResponse: "",
      iqacDesignation: "",
      iqacDesignationClarificationResponse: "",
      iqacMobile: "",
      iqacMobileClarificationResponse: "",
      iqacAlternateMobile: "",
      iqacAlternateMobileClarificationResponse: "",
      iqacEmail: "",
      iqacEmailClarificationResponse: "",
      iqacAlternateEmail: "",
      iqacAlternateEmailClarificationResponse: "",
      website: "",
      websiteClarificationResponse: "",
      natureOfUniversityAct: "",
      natureOfUniversityActClarificationResponse: "",
      specialStatus: "",
      specialStatusClarificationResponse: "",
      natureByManagement: "",
      natureByManagementClarificationResponse: "",
      genderSpecific: "",
      genderSpecificClarificationResponse: "",

      minorityStatus: "",
      minorityStatusClarificationResponse: "",
      minorityStatusYes: null,
      minorityStatusYesClarificationResponse: "",
      minorityStatusFileSize: 2,
      minorityStatusYesFileId: null,
      minorityStatusYesFileUrl: null,

      typeOfUniversity: "",
      typeOfUniversityClarificationResponse: "",
      specificType: "",
      specificTypeClarificationResponse: "",

      maleStudentsClarificationResponse: "",
      femaleStudentsClarificationResponse: "",
      transgenderStudentsClarificationResponse: "",
      totalStudentsClarificationResponse: "",
      maleStudents: "",
      femaleStudents: "",
      transgenderStudents: "",
      totalStudents: "", // calculated

      previouslyAccredited: true,
      previouslyAccreditedYes: [],
      previouslyAccreditedYesClarificationResponse: [],
      declarationDate: null,
    },
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      saveBasicEligibilityData();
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
      count +
      (values[field] !== 0 && values[field] !== null && values[field] !== ""
        ? 1
        : 0),
    0
  );

  const handleChangeState = (e) => {
    const { name, value } = e.target;
    if (value) {
      setFieldValue("state", value);
      getDistrictOptions(value);
    }
  };

  const handleAdd = () => {
    const updated = [
      ...formik.values?.previouslyAccreditedYes,
      {
        cycle: "",
        grade: "",
        cgpa: "",
        declarationDate: null,
      },
    ];
    setFieldValue("previouslyAccreditedYes", updated);
  };

  const handleRemove = (index) => {
    const updated = [...formik.values?.previouslyAccreditedYes];
    updated.splice(index, 1);
    setFieldValue("previouslyAccreditedYes", updated);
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

  // 2️⃣ Separated async function
  const fetchUniversityDropdowns = async () => {
    return Promise.all([
      getEstablishUniFetchAll(),
      getSpecialStatus(),
      getUniversityManagementTypes(),
      getUniversityGenderType(),
      getDisciplineUniversity(),
    ]);
  };

  // 3️⃣ Call it inside useEffect using then-catch-finally
  useEffect(() => {
    setDropdownLoading(true);

    fetchUniversityDropdowns()
      .then(
        ([
          universityActRes,
          specialStatusRes,
          managementTypesRes,
          genderTypeRes,
          programTypesRes,
        ]) => {
          if (universityActRes && universityActRes?.data?.length > 0) {
            const newEsta = universityActRes?.data?.map((ele, idx) => {
              return {
                label: ele?.establishName,
                value: ele?.establishId,
              };
            });

            setUniversityActOptions(newEsta);
          }
          if (specialStatusRes && specialStatusRes?.data?.length > 0) {
            const newSpeSta = specialStatusRes?.data?.map((ele, idx) => {
              return {
                label: ele?.statusName,
                value: ele?.specialStatusId,
              };
            });

            setSpecialStatus(newSpeSta);
          }
          if (managementTypesRes && managementTypesRes?.data?.length > 0) {
            const newManTres = managementTypesRes?.data?.map((ele, idx) => {
              return {
                label: ele?.managementName,
                value: ele?.managementId,
              };
            });
            setUniversityManagementoptions(newManTres);
          }
          if (genderTypeRes && genderTypeRes?.data?.length > 0) {
            const newGenTyres = genderTypeRes?.data?.map((ele, idx) => {
              return {
                label: ele?.genderName,
                value: ele?.universityByGenderId,
              };
            });
            setGenderTypeforUniversity(newGenTyres);
          }
          if (programTypesRes && programTypesRes?.data?.length > 0) {
            const newDeciTyres = programTypesRes?.data?.map((ele, idx) => {
              return {
                label: ele?.disciplineName,
                value: ele?.disciplineId,
              };
            });
            setProgramTypesforUniversity(newDeciTyres);
          }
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

  // Automatically calculate total
  useEffect(() => {
    const male = Number(values?.maleStudents) || 0;
    const female = Number(values?.femaleStudents) || 0;
    const trans = Number(values?.transgenderStudents) || 0;
    setFieldValue("totalStudents", male + female + trans);
  }, [
    values?.maleStudents,
    values?.femaleStudents,
    values?.transgenderStudents,
  ]);

  const UpdateMeassageResponse = async () => {
    const payload = {
      institutionDetails: formik?.values?.institutionDetails,
      communicationDetails: formik?.values?.communicationDetails,
      qualityAssuranceDetails: formik?.values?.qualityAssuranceDetails,
      classification: formik?.values?.classification,
      minorityStatus: formik?.values?.minorityStatusObj,
      studentEnrollment: formik?.values?.studentEnrollment,
      previousAccreditation: {
        accreditationRecords: formik?.values?.accreditationRecords,
      },
    };
    try {
      if (clarificationId === undefined) {
        throw new Error("clarification ID is required");
      }
      const data = await submitStep2UniversityStatus(
        clarificationId,
        payload,
        userInfo?.instRole == "hei" ? "institution" : userInfo?.instRole,
        institutionId
      );
      onUpdate();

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

  const saveBasicEligibilityData = async () => {
    try {
      if (userRegId === undefined) {
        throw new Error("Institute ID is required");
      }

      const generalInformationForCollege = {
        institutionDetails: {
          name: formik.values.universityName || "",
          aisheCertificateDocument: {
            fileId: formik.values?.aisheCertificateFileId || "",
            purpose: "establishmentDocument",
          },
          addressLine1: formik.values.addressLine1 || "",
          addressLine2: formik.values.addressLine2 || "",
          townOrCity: formik.values.city || "",
          district: formik.values.district || "",
          state: formik.values.state || "",
          pincode: formik.values.pincode || "",
          locationType: formik.values.location || "",
          websiteUrl: formik.values.website || "",
        },
        communicationDetails: {
          headOfInstitution: formik.values?.instiHeadName || "",
          headDesignation: formik.values?.instiDesignation || "",
          alternateMobileNumber: formik.values?.instiAlternateMobile || "",
          alternateEmailId: formik.values?.instiAlternateEmail || "",
        },
        qualityAssuranceDetails: {
          iqacDirectorName: formik.values?.iqacName || "",
          directorDesignation: formik.values?.iqacDesignation || "",
          primaryMobileNumber: formik.values?.iqacMobile || "",
          alternateMobileNumber: formik.values?.iqacAlternateMobile || "",
          officialEmailId: formik.values?.iqacEmail || "",
          alternateEmailId: formik.values?.iqacAlternateEmail || "",
        },
        minorityStatus: {
          isMinorityInstitution: formik.values?.minorityStatus === "yes",
          minorityCertificateDocument:
            formik.values?.minorityStatus === "yes"
              ? {
                  fileId: formik.values?.minorityStatusYesFileId,
                  purpose: "minorityCertificateDocument",
                }
              : {},
        },
        classification: {
          natureByAct: formik.values?.natureOfUniversityAct || "",
          specialStatus: formik.values?.specialStatus || "",
          natureByManagement: formik.values?.natureByManagement || "",
          genderClassification: formik.values?.genderSpecific || "",
          type: formik.values?.typeOfUniversity || "",
          discipline: formik.values?.specificType || "",
        },
        studentEnrollment: {
          male: formik.values?.maleStudents || 0,
          female: formik.values?.femaleStudents || 0,
          transgender: formik.values?.transgenderStudents || 0,
          total: formik.values?.totalStudents || 0,
        },
        previousAccreditation: {
          isAccreditedBefore: formik.values?.previouslyAccredited === "yes",
          accreditationRecords:
            formik.values?.previouslyAccredited === "yes"
              ? formik.values?.previouslyAccreditedYes.map((item) => ({
                  cycle: item.cycle || "",
                  grade: item.grade || "",
                  cgpa: parseFloat(item.cgpa).toFixed(2) || "",
                  declarationDate:
                    dayjs(item.declarationDate).format("DD-MM-YYYY") || "",
                }))
              : [],
        },
      };
      const saveDataStep1 = await updateUniversityStep2(
        userRegId,
        generalInformationForCollege
      );

      UpdateMeassageResponse();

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

  const isPreviouslyAccreditedToggle =
    instituteDetails?.basicDetails?.isPreviouslyAccredited;
  const isUpload = useSelector((state) => state.unibasic.isUpload);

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
  const getDistrictOptions = (stateId) => {
    fetchDistrictByStateId(stateId)
      .then((res) => {
        if (res && res?.length > 0) {
          const newData = res?.map((ele) => {
            return {
              ...ele,
              label: ele?.districtName,
              value: ele?.districtId,
            };
          });
          setDistrictOp(newData);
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
  useEffect(() => {
    getSateOptions();
  }, []);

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
  useEffect(() => {
    if (previewData) {
      if (previewData?.basicDetails)
        setBasicDetailsUni(formik, previewData.basicDetails);
    }
    if (previewData) {
      if (previewData?.generalInformation)
        handleGeneralInfoUni(
          formik,
          previewData.generalInformation,
          getDistrictOptions
        );
    }
  }, [previewData]);
  const handleGenderSpecificChange = (e) => {
    // Find the corresponding object to get the label text
    const { name, value } = e.target;
    const selectedOption = genderTypeforUniversity.find(
      (opt) => opt.value === value
    );
    const selectedLabel = selectedOption ? selectedOption.label : "";
    // First, update the value of the dropdown itself
    setFieldValue(name, value);
    // Now, apply the conditional logic based on the *label* of the selection
    if (selectedLabel === "Women's University") {
      setFieldValue("maleStudents", "0");
    } else if (selectedLabel === "Men's College") {
      setFieldValue("femaleStudents", "0");
    }
  };
  return (
    <Box>
      {/* <FeildShower
        title="2. General Details"
        answered={answered}
        total={total}
      /> */}

      <form onSubmit={formik.handleSubmit}>
        <Container sx={{ mt: 3 }}>
          <Grid container spacing={2} rowGap={3}>
            <Grid size={12}>
              <Typography variant="h6">
                2.1 {t("Name_of_the_University")} {requireSpan()}
                <HelpTooltip title="(This is the authorized name under which the institution is recognized and functioning)" />
              </Typography>
              <TextField
                autoComplete="off"
                disabled={
                  !formik?.values?.institutionDetails?.name
                    ?.isClarificationRequired || status
                }
                // required
                fullWidth
                placeholder="Enter Name of the University"
                name="universityName"
                value={values?.universityName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.universityName && Boolean(errors.universityName)}
                helperText={touched.universityName && errors.universityName}
                size="medium"
                sx={textField}
              />
              {formik?.values?.institutionDetails?.name
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography color="error" variant="body2" mt={1}>
                    {
                      formik?.values?.institutionDetails?.name
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.name.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.name.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.name.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.name.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.name.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.name.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.name
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.name
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.name.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography variant="h6">2.2 {t("Aishe_ID")}</Typography>
              <TextField
                autoComplete="off"
                // required
                fullWidth
                value={values?.aisheId}
                error={touched.aisheId && Boolean(errors.aisheId)}
                helperText={touched.aisheId && errors.aisheId}
                size="small"
                sx={textField}
                disabled={true}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }} mt={4.5}>
              <MuiFileUploadComponent
                // disabled={true}
                disabled={
                  !formik?.values?.institutionDetails?.aisheCertificateDocument
                    ?.isClarificationRequired || status
                }
                name={"aisheCertificate"}
                value={values?.aisheCertificate}
                onClear={() => {
                  handleFileClear(`aisheCertificate`);
                }}
                onFileSelect={async (file, error) => {
                  await handleFileSelect(file, error, "aisheCertificate");
                }}
                onUpload={async (file) => {
                  const response = await handleUpload(file, "aisheCertificate");
                  if (response?.success) {
                    handleUploadSuccess(response, "aisheCertificate");
                    await formik.setFieldValue(
                      "aisheCertificateFileId",
                      response?.data?.mediaId || ""
                    );
                    return response;
                  }
                }}
                acceptedFileTypes=".pdf"
                maxFileSizeMB={values?.aisheCertificateFileSize}
                fullWidth
                fError={
                  (formik.values?.aisheCertificate &&
                    !formik.values?.aisheCertificateFileId &&
                    `Click the upload icon to upload the PDF.`) ||
                  errors?.aisheCertificateFileId ||
                  errors?.aisheCertificate
                }
                onBlur={formik.handleBlur}
                placeholder={"Upload AISHE certificate"}
                // required
                mediaId={values?.aisheCertificateFileId || ""}
                formik={formik}
              />

              {formik?.values?.institutionDetails?.aisheCertificateDocument
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.institutionDetails
                        ?.aisheCertificateDocument?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.aisheCertificateDocument.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.aisheCertificateDocument.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.aisheCertificateDocument.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.aisheCertificateDocument.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.aisheCertificateDocument.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.aisheCertificateDocument.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.aisheCertificateDocument
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.aisheCertificateDocument
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.aisheCertificateDocument.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6">2.3 {t("Address_Line_One")}</Typography>
              <TextField
                // disabled={true}
                disabled={
                  !formik?.values?.institutionDetails?.addressLine1
                    ?.isClarificationRequired || status
                }
                autoComplete="off"
                // required
                fullWidth
                placeholder="Enter Address Line 1"
                name="addressLine1"
                value={values?.addressLine1}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.addressLine1 && Boolean(errors.addressLine1)}
                helperText={touched.addressLine1 && errors.addressLine1}
                sx={textField}
              />
              {formik?.values?.institutionDetails?.addressLine1
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.institutionDetails?.addressLine1
                        ?.clarificationMessage
                    }
                  </Typography>

                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.addressLine1.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.addressLine1.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.addressLine1.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.addressLine1.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.addressLine1.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.addressLine1.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.addressLine1
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.addressLine1
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.addressLine1.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            {/* Address Line 2 */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6">
                {t("Address_Line_Two")}{" "}
                <span style={{ color: "grey" }}>({t("Optional")})</span>
              </Typography>
              <TextField
                // disabled={true}
                disabled={
                  !formik?.values?.institutionDetails?.addressLine2
                    ?.isClarificationRequired || status
                }
                autoComplete="off"
                fullWidth
                placeholder="Enter Address Line 2"
                name="addressLine2"
                value={values?.addressLine2}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.addressLine2 && Boolean(errors.addressLine2)}
                helperText={touched.addressLine2 && errors.addressLine2}
                sx={textField}
              />
              {formik?.values?.institutionDetails?.addressLine2
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.institutionDetails?.addressLine2
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.addressLine2.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.addressLine2.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.addressLine2.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.addressLine2.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.addressLine2.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.addressLine2.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.addressLine2
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.addressLine2
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.addressLine2.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            {/* State/UT */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="h6">{t("State_UT")}</Typography>

              <SelectDropdown
                // disabled={true}
                disabled={
                  !formik?.values?.institutionDetails?.state
                    ?.isClarificationRequired || status
                }
                // required
                fullWidth
                label={`${!values?.state ? "Select" : ""}`}
                name="state"
                value={values?.state}
                onChange={handleChangeState}
                onBlur={handleBlur}
                error={touched.state && Boolean(errors.state)}
                helperText={touched.state && errors.state}
                options={sateOp}
                sx={styeleTextDropdwon}
              />
              {formik?.values?.institutionDetails?.state
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.institutionDetails?.state
                        ?.clarificationMessage
                    }
                  </Typography>

                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.state.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.state.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.state.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.state.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.state.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.state.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.state
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.state
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.state.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            {/* District */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="h6">{t("District")}</Typography>

              <SelectDropdown
                disabled={
                  !formik?.values?.institutionDetails?.district
                    ?.isClarificationRequired || status
                }
                // required
                fullWidth
                label={`${!values?.district ? "Select" : ""}`}
                name="district"
                value={values?.district}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.district && Boolean(errors.district)}
                helperText={touched.district && errors.district}
                options={districtOp}
                sx={styeleTextDropdwon}
              />
              {formik?.values?.institutionDetails?.district
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.institutionDetails?.district
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.district.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.district.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.district.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.district.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.district.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.district.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.district
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.district
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.district.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            {/* Town/City */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="h6">{t("Town_City")}</Typography>
              <TextField
                autoComplete="off"
                disabled={
                  !formik?.values?.institutionDetails?.townOrCity
                    ?.isClarificationRequired || status
                }
                // required
                fullWidth
                name="city"
                value={values?.city}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.city && Boolean(errors.city)}
                helperText={touched.city && errors.city}
                placeholder="Enter Town/City Name"
                sx={textField}
              />
              {formik?.values?.institutionDetails?.townOrCity
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.institutionDetails?.townOrCity
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.townOrCity.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.townOrCity.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.townOrCity.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.townOrCity.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.townOrCity.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.townOrCity.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.townOrCity
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.townOrCity
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.townOrCity.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            {/* Pincode */}
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Typography variant="h6">{t("Pincode")}</Typography>
              <TextField
                disabled={
                  !formik?.values?.institutionDetails?.pincode
                    ?.isClarificationRequired || status
                }
                autoComplete="off"
                // required
                fullWidth
                name="pincode"
                value={values.pincode}
                onChange={(e) => {
                  // strip non‑digits & cap at 6
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
                  formik.setFieldValue("pincode", digits);
                }}
                onBlur={handleBlur}
                error={touched.pincode && Boolean(errors.pincode)}
                helperText={touched.pincode && errors.pincode}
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
              {formik?.values?.institutionDetails?.pincode
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.institutionDetails?.pincode
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.pincode.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.pincode.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.pincode.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.pincode.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.pincode.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.pincode.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.pincode
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.pincode
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.pincode.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            <Grid size={12}>
              <FormControl>
                <Typography variant="h6">
                  2.4 {t("Location")} ({t("Type")}) {requireSpan()}
                </Typography>
                <RadioGroup
                  row
                  name="location"
                  value={values?.location}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  sx={{ mt: 1, color: "grey" }}
                >
                  {["Urban", "Semi-Urban", "Rural", "Tribal"].map((loc) => (
                    <FormControlLabel
                      key={loc}
                      value={loc}
                      control={
                        <Radio
                          disabled={
                            !formik?.values?.institutionDetails?.locationType
                              ?.isClarificationRequired || status
                          }
                          sx={{ color: "grey" }}
                        />
                      }
                      label={t(loc)}
                    />
                  ))}
                </RadioGroup>

                {formik?.values?.institutionDetails?.locationType
                  ?.isClarificationRequired && !status ? (
                  <>
                    <Typography
                      component="div"
                      color="error"
                      variant="body2"
                      sx={{ wordBreak: "break-word" }}
                    >
                      {
                        formik?.values?.institutionDetails?.locationType
                          ?.clarificationMessage
                      }
                    </Typography>
                    <FormControl component="fieldset" fullWidth>
                      <TextField
                        sx={textAreaStyle}
                        label="Clarification message"
                        multiline
                        rows={2}
                        name="institutionDetails.locationType.clarificationResponse"
                        value={
                          getIn(
                            formik.values,
                            "institutionDetails.locationType.clarificationResponse"
                          ) || ""
                        }
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          getIn(
                            formik.touched,
                            "institutionDetails.locationType.clarificationResponse"
                          ) &&
                            getIn(
                              formik.errors,
                              "institutionDetails.locationType.clarificationResponse"
                            )
                        )}
                        helperText={
                          getIn(
                            formik.touched,
                            "institutionDetails.locationType.clarificationResponse"
                          ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.locationType.clarificationResponse"
                          )
                        }
                      />
                    </FormControl>
                  </>
                ) : formik?.values?.institutionDetails?.locationType
                    ?.isClarificationRequired && status ? (
                  <CommonMessageBox
                    message={
                      formik?.values?.institutionDetails?.locationType
                        ?.clarificationMessage
                    }
                    reply={getIn(
                      formik.values,
                      "institutionDetails.locationType.clarificationResponse"
                    )}
                  />
                ) : null}
              </FormControl>
              <Grid size={12}>
                {touched.location && errors.location && (
                  <Typography color="error" variant="caption">
                    {errors.location}
                  </Typography>
                )}
              </Grid>
            </Grid>
            {/* Website URL */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="h6">
                2.5 {t("Website_Url")} {requireSpan()}
              </Typography>
              <TextField
                autoComplete="off"
                disabled={
                  !formik?.values?.institutionDetails?.websiteUrl
                    ?.isClarificationRequired || status
                }
                // required
                fullWidth
                placeholder="e.g https://example.com | http://example.com | www.example.com |example.com"
                name="website"
                value={values?.website}
                onChange={handleChange}
                onBlur={formik.handleBlur}
                error={touched.website && Boolean(errors.website)}
                helperText={touched.website && errors.website}
                sx={textField}
              />
              {formik?.values?.institutionDetails?.websiteUrl
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.institutionDetails?.websiteUrl
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="institutionDetails.websiteUrl.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "institutionDetails.websiteUrl.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "institutionDetails.websiteUrl.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "institutionDetails.websiteUrl.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "institutionDetails.websiteUrl.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "institutionDetails.websiteUrl.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.institutionDetails?.websiteUrl
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.institutionDetails?.websiteUrl
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "institutionDetails.websiteUrl.clarificationResponse"
                  )}
                />
              ) : null}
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
                    <TextField
                      disabled={
                        !formik?.values?.communicationDetails?.headOfInstitution
                          ?.isClarificationRequired || status
                      }
                      autoComplete="off"
                      // required
                      fullWidth
                      name="instiHeadName"
                      value={formik.values?.instiHeadName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.instiHeadName && errors.instiHeadName
                      )}
                      helperText={
                        formik.touched.instiHeadName && errors.instiHeadName
                      }
                      placeholder="Institution Head Name"
                      sx={textField}
                    />

                    {formik?.values?.communicationDetails?.headOfInstitution
                      ?.isClarificationRequired && !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.communicationDetails
                              ?.headOfInstitution?.clarificationMessage
                          }
                        </Typography>

                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="communicationDetails.headOfInstitution.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "communicationDetails.headOfInstitution.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "communicationDetails.headOfInstitution.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "communicationDetails.headOfInstitution.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "communicationDetails.headOfInstitution.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "communicationDetails.headOfInstitution.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.communicationDetails?.headOfInstitution
                        ?.isClarificationRequired && status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.communicationDetails
                            ?.headOfInstitution?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "communicationDetails.headOfInstitution.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>

                  {/* Designation */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" mb={1}>
                      {t("Designation")}
                    </Typography>
                    <TextField
                      disabled={
                        !formik?.values?.communicationDetails?.headDesignation
                          ?.isClarificationRequired || status
                      }
                      autoComplete="off"
                      // required
                      fullWidth
                      name="instiDesignation"
                      value={formik.values?.instiDesignation}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        touched.instiDesignation && errors.instiDesignation
                      )}
                      helperText={
                        formik.touched.instiDesignation &&
                        errors.instiDesignation
                      }
                      placeholder="Enter the Designation"
                      sx={textField}
                    />
                    {formik?.values?.communicationDetails?.headDesignation
                      ?.isClarificationRequired && !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.communicationDetails
                              ?.headDesignation?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="communicationDetails.headDesignation.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "communicationDetails.headDesignation.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "communicationDetails.headDesignation.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "communicationDetails.headDesignation.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "communicationDetails.headDesignation.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "communicationDetails.headDesignation.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.communicationDetails?.headDesignation
                        ?.isClarificationRequired && status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.communicationDetails?.headDesignation
                            ?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "communicationDetails.headDesignation.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>

                  {/* Registered Mobile Number (with +91 and divider) */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" mb={1}>
                      {t("Registered_Mobile_Number")}
                    </Typography>
                    <TextField
                      fullWidth
                      name="instiRegisteredMobile"
                      disabled
                      autoComplete="off"
                      value={formik.values?.instiRegisteredMobile}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        touched.instiRegisteredMobile &&
                          errors.instiRegisteredMobile
                      )}
                      helperText={
                        touched.instiRegisteredMobile &&
                        errors.instiRegisteredMobile
                      }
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
                  </Grid>

                  {/* Alternate Mobile Number (with +91 and divider) */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" mb={1}>
                      {t("Alternate_Number")} ({t("Optional")})
                    </Typography>
                    <TextField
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
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        touched.instiAlternateMobile &&
                          errors.instiAlternateMobile
                      )}
                      helperText={
                        touched.instiAlternateMobile &&
                        errors.instiAlternateMobile
                      }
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
                      disabled={
                        !formik?.values?.communicationDetails
                          ?.alternateMobileNumber?.isClarificationRequired ||
                        status
                      }
                    />
                    {formik?.values?.communicationDetails?.alternateMobileNumber
                      ?.isClarificationRequired && !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.communicationDetails
                              ?.alternateMobileNumber?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="communicationDetails.alternateMobileNumber.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "communicationDetails.alternateMobileNumber.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "communicationDetails.alternateMobileNumber.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "communicationDetails.alternateMobileNumber.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "communicationDetails.alternateMobileNumber.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "communicationDetails.alternateMobileNumber.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.communicationDetails
                        ?.alternateMobileNumber?.isClarificationRequired &&
                      status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.communicationDetails
                            ?.alternateMobileNumber?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "communicationDetails.alternateMobileNumber.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>

                  {/* Registered Email */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" mb={1}>
                      {t("Registered_Official_mail")}
                    </Typography>
                    <TextField
                      fullWidth
                      // required
                      name="instiRegisteredEmail"
                      disabled
                      autoComplete="off"
                      value={formik.values?.instiRegisteredEmail}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        touched.instiRegisteredEmail &&
                          errors.instiRegisteredEmail
                      )}
                      helperText={
                        touched.instiRegisteredEmail &&
                        errors.instiRegisteredEmail
                      }
                      sx={textField}
                    />
                  </Grid>

                  {/* Alternate Email */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" mb={1}>
                      {t("Alternate_mail")} ({t("Optional")})
                    </Typography>
                    <TextField
                      disabled={
                        !formik?.values?.communicationDetails?.alternateEmailId
                          ?.isClarificationRequired || status
                      }
                      fullWidth
                      name="instiAlternateEmail"
                      autoComplete="off"
                      value={formik.values?.instiAlternateEmail}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        touched.instiAlternateEmail &&
                          errors.instiAlternateEmail
                      )}
                      helperText={
                        touched.instiAlternateEmail &&
                        errors.instiAlternateEmail
                      }
                      placeholder="Enter alternate Email-id"
                      sx={textField}
                    />
                    {formik?.values?.communicationDetails?.alternateEmailId
                      ?.isClarificationRequired && !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.communicationDetails
                              ?.alternateEmailId?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="communicationDetails.alternateEmailId.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "communicationDetails.alternateEmailId.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "communicationDetails.alternateEmailId.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "communicationDetails.alternateEmailId.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "communicationDetails.alternateEmailId.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "communicationDetails.alternateEmailId.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.communicationDetails?.alternateEmailId
                        ?.isClarificationRequired && status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.communicationDetails?.alternateEmailId
                            ?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "communicationDetails.alternateEmailId.clarificationResponse"
                        )}
                      />
                    ) : null}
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
                    <TextField
                      autoComplete="off"
                      disabled={
                        !formik?.values?.qualityAssuranceDetails
                          ?.iqacDirectorName?.isClarificationRequired || status
                      }
                      // required
                      fullWidth
                      placeholder="Name of the IQAC Director"
                      name="iqacName"
                      value={formik.values?.iqacName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.iqacName &&
                        Boolean(formik.errors.iqacName)
                      }
                      helperText={formik.touched.iqacName && errors.iqacName}
                      sx={textField}
                    />
                    {formik?.values?.qualityAssuranceDetails?.iqacDirectorName
                      ?.isClarificationRequired && !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.qualityAssuranceDetails
                              ?.iqacDirectorName?.clarificationMessage
                          }
                        </Typography>

                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="qualityAssuranceDetails.iqacDirectorName.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "qualityAssuranceDetails.iqacDirectorName.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.iqacDirectorName.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "qualityAssuranceDetails.iqacDirectorName.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.iqacDirectorName.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "qualityAssuranceDetails.iqacDirectorName.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.qualityAssuranceDetails
                        ?.iqacDirectorName?.isClarificationRequired &&
                      status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.qualityAssuranceDetails
                            ?.iqacDirectorName?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "qualityAssuranceDetails.iqacDirectorName.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>

                  {/* 2. Designation */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" gutterBottom>
                      {t("Designation")} {requireSpan()}
                    </Typography>
                    <TextField
                      disabled={
                        !formik?.values?.qualityAssuranceDetails
                          ?.directorDesignation?.isClarificationRequired ||
                        status
                      }
                      autoComplete="off"
                      // required
                      fullWidth
                      placeholder="Enter Designation"
                      name="iqacDesignation"
                      value={formik.values?.iqacDesignation}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.iqacDesignation &&
                        Boolean(formik.errors.iqacDesignation)
                      }
                      helperText={
                        formik.touched.iqacDesignation && errors.iqacDesignation
                      }
                      sx={textField}
                    />
                    {formik?.values?.qualityAssuranceDetails
                      ?.directorDesignation?.isClarificationRequired &&
                    !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.qualityAssuranceDetails
                              ?.directorDesignation?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="qualityAssuranceDetails.directorDesignation.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "qualityAssuranceDetails.directorDesignation.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.directorDesignation.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "qualityAssuranceDetails.directorDesignation.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.directorDesignation.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "qualityAssuranceDetails.directorDesignation.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.qualityAssuranceDetails
                        ?.directorDesignation?.isClarificationRequired &&
                      status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.qualityAssuranceDetails
                            ?.directorDesignation?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "qualityAssuranceDetails.directorDesignation.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>

                  {/* 3. Mobile Number */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" gutterBottom>
                      {t("Mobile_Number")} {requireSpan()}
                    </Typography>
                    <TextField
                      disabled={
                        !formik?.values?.qualityAssuranceDetails
                          ?.primaryMobileNumber?.isClarificationRequired ||
                        status
                      }
                      autoComplete="off"
                      // required
                      fullWidth
                      name="iqacMobile"
                      value={formik.values?.iqacMobile}
                      placeholder="Enter your Mobile number"
                      onChange={(e) => {
                        const onlyNums = e.target.value.replace(/\D/g, ""); // remove non-digits
                        if (onlyNums.length <= 10) {
                          formik.setFieldValue("iqacMobile", onlyNums);
                        }
                      }}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.iqacMobile &&
                        Boolean(formik.errors.iqacMobile)
                      }
                      helperText={
                        formik.touched.iqacMobile && errors.iqacMobile
                      }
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
                    {formik?.values?.qualityAssuranceDetails
                      ?.primaryMobileNumber?.isClarificationRequired &&
                    !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.qualityAssuranceDetails
                              ?.primaryMobileNumber?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="qualityAssuranceDetails.primaryMobileNumber.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "qualityAssuranceDetails.primaryMobileNumber.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.primaryMobileNumber.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "qualityAssuranceDetails.primaryMobileNumber.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.primaryMobileNumber.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "qualityAssuranceDetails.primaryMobileNumber.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.qualityAssuranceDetails
                        ?.primaryMobileNumber?.isClarificationRequired &&
                      status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.qualityAssuranceDetails
                            ?.primaryMobileNumber?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "qualityAssuranceDetails.primaryMobileNumber.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>

                  {/* 4. Alternate Mobile */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" gutterBottom>
                      {t("Alternate_Number")}
                    </Typography>
                    <TextField
                      disabled={
                        !formik?.values?.qualityAssuranceDetails
                          ?.alternateMobileNumber?.isClarificationRequired ||
                        status
                      }
                      autoComplete="off"
                      fullWidth
                      placeholder="Enter your mobile number"
                      name="iqacAlternateMobile"
                      value={formik.values?.iqacAlternateMobile}
                      onChange={(e) => {
                        const onlyNums = e.target.value.replace(/\D/g, ""); // remove non-digits
                        if (onlyNums.length <= 10) {
                          formik.setFieldValue("iqacAlternateMobile", onlyNums);
                        }
                      }}
                      onBlur={formik.handleBlur}
                      error={
                        touched.iqacAlternateMobile &&
                        Boolean(formik.errors.iqacAlternateMobile)
                      }
                      helperText={
                        touched.iqacAlternateMobile &&
                        errors.iqacAlternateMobile
                      }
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
                    {formik?.values?.qualityAssuranceDetails
                      ?.alternateMobileNumber?.isClarificationRequired &&
                    !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.qualityAssuranceDetails
                              ?.alternateMobileNumber?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="qualityAssuranceDetails.alternateMobileNumber.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "qualityAssuranceDetails.alternateMobileNumber.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.alternateMobileNumber.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "qualityAssuranceDetails.alternateMobileNumber.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.alternateMobileNumber.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "qualityAssuranceDetails.alternateMobileNumber.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.qualityAssuranceDetails
                        ?.alternateMobileNumber?.isClarificationRequired &&
                      status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.qualityAssuranceDetails
                            ?.alternateMobileNumber?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "qualityAssuranceDetails.alternateMobileNumber.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>

                  {/* 5. Official Email */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" gutterBottom>
                      {t("Official_mail")} {requireSpan()}
                    </Typography>
                    <TextField
                      disabled={
                        !formik?.values?.qualityAssuranceDetails
                          ?.officialEmailId?.isClarificationRequired || status
                      }
                      autoComplete="off"
                      // required
                      fullWidth
                      placeholder="Enter Email-id"
                      name="iqacEmail"
                      value={formik.values?.iqacEmail}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.iqacEmail &&
                        Boolean(formik.errors.iqacEmail)
                      }
                      helperText={formik.touched.iqacEmail && errors.iqacEmail}
                      sx={textField}
                    />
                    {formik?.values?.qualityAssuranceDetails?.officialEmailId
                      ?.isClarificationRequired && !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.qualityAssuranceDetails
                              ?.officialEmailId?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="qualityAssuranceDetails.officialEmailId.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "qualityAssuranceDetails.officialEmailId.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.officialEmailId.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "qualityAssuranceDetails.officialEmailId.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.officialEmailId.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "qualityAssuranceDetails.officialEmailId.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.qualityAssuranceDetails?.officialEmailId
                        ?.isClarificationRequired && status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.qualityAssuranceDetails
                            ?.officialEmailId?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "qualityAssuranceDetails.officialEmailId.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>

                  {/* 6. Alternate Email */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="h6" gutterBottom>
                      {t("Alternate_mail")}
                    </Typography>
                    <TextField
                      disabled={
                        !formik?.values?.qualityAssuranceDetails
                          ?.alternateEmailId?.isClarificationRequired || status
                      }
                      autoComplete="off"
                      fullWidth
                      placeholder="Enter Email-id"
                      name="iqacAlternateEmail"
                      value={formik.values?.iqacAlternateEmail}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        touched.iqacAlternateEmail &&
                        Boolean(formik.errors.iqacAlternateEmail)
                      }
                      helperText={
                        touched.iqacAlternateEmail && errors.iqacAlternateEmail
                      }
                      sx={textField}
                    />
                    {formik?.values?.qualityAssuranceDetails?.alternateEmailId
                      ?.isClarificationRequired && !status ? (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {
                            formik?.values?.qualityAssuranceDetails
                              ?.alternateEmailId?.clarificationMessage
                          }
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="Clarification message"
                            multiline
                            rows={2}
                            name="qualityAssuranceDetails.alternateEmailId.clarificationResponse"
                            value={
                              getIn(
                                formik.values,
                                "qualityAssuranceDetails.alternateEmailId.clarificationResponse"
                              ) || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.alternateEmailId.clarificationResponse"
                              ) &&
                                getIn(
                                  formik.errors,
                                  "qualityAssuranceDetails.alternateEmailId.clarificationResponse"
                                )
                            )}
                            helperText={
                              getIn(
                                formik.touched,
                                "qualityAssuranceDetails.alternateEmailId.clarificationResponse"
                              ) &&
                              getIn(
                                formik.errors,
                                "qualityAssuranceDetails.alternateEmailId.clarificationResponse"
                              )
                            }
                          />
                        </FormControl>
                      </>
                    ) : formik?.values?.qualityAssuranceDetails
                        ?.alternateEmailId?.isClarificationRequired &&
                      status ? (
                      <CommonMessageBox
                        message={
                          formik?.values?.qualityAssuranceDetails
                            ?.alternateEmailId?.clarificationMessage
                        }
                        reply={getIn(
                          formik.values,
                          "qualityAssuranceDetails.alternateEmailId.clarificationResponse"
                        )}
                      />
                    ) : null}
                  </Grid>
                </Grid>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6">
                2.8 {t("Nature_of_the_University_Established_as_per_Act")}{" "}
                {requireSpan()}
              </Typography>
              <SelectDropdown
                fullWidth
                // required
                disabled={
                  !formik?.values?.classification?.natureByAct
                    ?.isClarificationRequired || status
                }
                label={t("select")}
                name={"natureOfUniversityAct"}
                value={values["natureOfUniversityAct"]}
                onChange={handleChange}
                onBlur={formik.handleBlur}
                error={
                  touched["natureOfUniversityAct"] &&
                  Boolean(errors["natureOfUniversityAct"])
                }
                helperText={
                  touched["natureOfUniversityAct"] &&
                  errors["natureOfUniversityAct"]
                }
                options={UniversityActoptions}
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
              {formik?.values?.classification?.natureByAct
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.classification?.natureByAct
                        .clarificationMessage
                    }
                  </Typography>

                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="classification.natureByAct.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "classification.natureByAct.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "classification.natureByAct.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "classification.natureByAct.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "classification.natureByAct.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "classification.natureByAct.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.classification?.natureByAct
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.classification?.natureByAct
                      .clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "classification.natureByAct.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6">
                2.9 {t("Special_Status")} ({t("If_any")}){" "}
              </Typography>
              <SelectDropdown
                disabled={
                  !formik?.values?.classification?.specialStatus
                    ?.isClarificationRequired || status
                }
                fullWidth
                label={t("select")}
                name={"specialStatus"}
                value={values["specialStatus"]}
                onChange={handleChange}
                onBlur={formik.handleBlur}
                error={
                  touched["specialStatus"] && Boolean(errors["specialStatus"])
                }
                helperText={touched["specialStatus"] && errors["specialStatus"]}
                options={specialStatus}
                sx={styeleTextDropdwon}
              />
              {formik?.values?.classification?.specialStatus
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.classification?.specialStatus
                        .clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="classification.specialStatus.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "classification.specialStatus.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "classification.specialStatus.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "classification.specialStatus.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "classification.specialStatus.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "classification.specialStatus.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.classification?.specialStatus
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.classification?.specialStatus
                      .clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "classification.specialStatus.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6" gutterBottom>
                2.10 {t("Nature_of_the_University")} ({t("By_Management")}){" "}
                {requireSpan()}
              </Typography>
              <SelectDropdown
                disabled={
                  !formik?.values?.classification?.natureByManagement
                    ?.isClarificationRequired || status
                }
                fullWidth
                // required
                label={t("select")}
                name={"natureByManagement"}
                value={values["natureByManagement"]}
                onChange={handleChange}
                onBlur={formik.handleBlur}
                error={
                  touched["natureByManagement"] &&
                  Boolean(errors["natureByManagement"])
                }
                helperText={
                  touched["natureByManagement"] && errors["natureByManagement"]
                }
                options={UniversityManagementoptions}
                sx={styeleTextDropdwon}
              />
              {formik?.values?.classification?.natureByManagement
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.classification?.natureByManagement
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="classification.natureByManagement.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "classification.natureByManagement.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "classification.natureByManagement.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "classification.natureByManagement.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "classification.natureByManagement.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "classification.natureByManagement.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.classification?.natureByManagement
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.classification?.natureByManagement
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "classification.natureByManagement.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6" gutterBottom>
                2.11 {t("Specify_the_University_by_Gender")} {requireSpan()}
              </Typography>
              <SelectDropdown
                disabled={
                  !formik?.values?.classification?.genderClassification
                    ?.isClarificationRequired || status
                }
                fullWidth
                // required
                label={t("select")}
                name={"genderSpecific"}
                value={values["genderSpecific"]}
                onChange={(e) => handleGenderSpecificChange(e)}
                onBlur={formik.handleBlur}
                error={
                  touched["genderSpecific"] && Boolean(errors["genderSpecific"])
                }
                helperText={
                  touched["genderSpecific"] && errors["genderSpecific"]
                }
                options={genderTypeforUniversity}
                sx={styeleTextDropdwon}
              />
              {formik?.values?.classification?.genderClassification
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.classification?.genderClassification
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="classification.genderClassification.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "classification.genderClassification.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "classification.genderClassification.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "classification.genderClassification.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "classification.genderClassification.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "classification.genderClassification.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.classification?.genderClassification
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.classification?.genderClassification
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "classification.genderClassification.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            {/* Minority Status */}
            <Grid size={12}>
              <FormControl>
                <Typography variant="h6">
                  2.12 {t("Minority_Status_of_the_University")} {requireSpan()}
                </Typography>
                <RadioGroup
                  row
                  name="minorityStatus"
                  value={values?.minorityStatus}
                  onChange={(e) =>
                    handleRadioChange(
                      e,
                      "minorityStatusYes",
                      "minorityStatus",
                      ""
                    )
                  }
                  onBlur={handleBlur}
                  sx={{ mt: 2, color: "grey" }}
                >
                  <FormControlLabel
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Yes")}
                    disabled={
                      !formik?.values?.minorityStatusObj?.minorityInstitution
                        ?.isClarificationRequired || status
                    }
                  />
                  <FormControlLabel
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("No")}
                    disabled={
                      !formik?.values?.minorityStatusObj?.minorityInstitution
                        ?.isClarificationRequired || status
                    }
                  />
                </RadioGroup>
                {formik?.values?.minorityStatusObj?.minorityInstitution
                  ?.isClarificationRequired && !status ? (
                  <>
                    <Typography
                      component="div"
                      color="error"
                      variant="body2"
                      sx={{ wordBreak: "break-word" }}
                    >
                      {
                        formik?.values?.minorityStatusObj?.minorityInstitution
                          ?.clarificationMessage
                      }
                    </Typography>

                    <FormControl component="fieldset" fullWidth>
                      <TextField
                        sx={textAreaStyle}
                        label="Clarification message"
                        multiline
                        rows={2}
                        name="minorityStatusObj.minorityInstitution.clarificationResponse"
                        value={
                          getIn(
                            formik.values,
                            "minorityStatusObj.minorityInstitution.clarificationResponse"
                          ) || ""
                        }
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          getIn(
                            formik.touched,
                            "minorityStatusObj.minorityInstitution.clarificationResponse"
                          ) &&
                            getIn(
                              formik.errors,
                              "minorityStatusObj.minorityInstitution.clarificationResponse"
                            )
                        )}
                        helperText={
                          getIn(
                            formik.touched,
                            "minorityStatusObj.minorityInstitution.clarificationResponse"
                          ) &&
                          getIn(
                            formik.errors,
                            "minorityStatusObj.minorityInstitution.clarificationResponse"
                          )
                        }
                      />
                    </FormControl>
                  </>
                ) : formik?.values?.minorityStatusObj?.minorityInstitution
                    ?.isClarificationRequired && status ? (
                  <CommonMessageBox
                    message={
                      formik?.values?.minorityStatusObj?.minorityInstitution
                        ?.clarificationMessage
                    }
                    reply={getIn(
                      formik.values,
                      "minorityStatusObj.minorityInstitution.clarificationResponse"
                    )}
                  />
                ) : null}
              </FormControl>
              <Grid>
                {touched.minorityStatus && errors.minorityStatus && (
                  <>
                    <Typography color="error" variant="caption">
                      {errors.minorityStatus}
                    </Typography>
                  </>
                )}
              </Grid>
            </Grid>
            {values?.minorityStatus === "yes" && (
              <Grid size={12}>
                <MuiFileUploadComponent
                  disabled={
                    !formik?.values?.minorityStatusObj
                      ?.minorityCertificateDocument?.isClarificationRequired ||
                    status
                  }
                  name={"minorityStatusYes"}
                  value={values?.minorityStatusYes}
                  onClear={() => {
                    handleFileClear(`minorityStatusYes`);
                  }}
                  onFileSelect={async (file, error) => {
                    await handleFileSelect(file, error, "minorityStatusYes");
                  }}
                  onUpload={async (file) => {
                    const response = await handleUpload(
                      file,
                      "minorityStatusYes"
                    );
                    if (response?.success) {
                      handleUploadSuccess(response, "minorityStatusYes");
                      await formik.setFieldValue(
                        "minorityStatusYesFileId",
                        response?.data?.mediaId || ""
                      );
                      return response;
                    }
                  }}
                  acceptedFileTypes=".pdf"
                  maxFileSizeMB={values?.minorityStatusFileSize}
                  fullWidth
                  fError={
                    errors?.minorityStatusYes ||
                    errors?.minorityStatusYesFileId ||
                    (values?.minorityStatusYes &&
                      !values?.minorityStatusYesFileId &&
                      `Click the upload icon to upload the PDF.`)
                  }
                  onBlur={formik.handleBlur}
                  placeholder="Upload file"
                  mediaId={values.minorityStatusYesFileId || ""}
                  formik={formik}
                />
                {formik?.values?.minorityStatusObj?.minorityCertificateDocument
                  ?.isClarificationRequired && !status ? (
                  <>
                    <Typography
                      component="div"
                      color="error"
                      variant="body2"
                      sx={{ wordBreak: "break-word" }}
                    >
                      {
                        formik?.values?.minorityStatusObj
                          ?.minorityCertificateDocument?.clarificationMessage
                      }
                    </Typography>
                    <FormControl component="fieldset" fullWidth>
                      <TextField
                        sx={textAreaStyle}
                        label="Clarification message"
                        multiline
                        rows={2}
                        name="minorityStatusObj.minorityCertificateDocument.clarificationResponse"
                        value={
                          getIn(
                            formik.values,
                            "minorityStatusObj.minorityCertificateDocument.clarificationResponse"
                          ) || ""
                        }
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(
                          getIn(
                            formik.touched,
                            "minorityStatusObj.minorityCertificateDocument.clarificationResponse"
                          ) &&
                            getIn(
                              formik.errors,
                              "minorityStatusObj.minorityCertificateDocument.clarificationResponse"
                            )
                        )}
                        helperText={
                          getIn(
                            formik.touched,
                            "minorityStatusObj.minorityCertificateDocument.clarificationResponse"
                          ) &&
                          getIn(
                            formik.errors,
                            "minorityStatusObj.minorityCertificateDocument.clarificationResponse"
                          )
                        }
                      />
                    </FormControl>
                  </>
                ) : formik?.values?.minorityStatusObj
                    ?.minorityCertificateDocument?.isClarificationRequired &&
                  status ? (
                  <CommonMessageBox
                    message={
                      formik?.values?.minorityStatusObj
                        ?.minorityCertificateDocument?.clarificationMessage
                    }
                    reply={getIn(
                      formik.values,
                      "minorityStatusObj.minorityCertificateDocument.clarificationResponse"
                    )}
                  />
                ) : null}
              </Grid>
            )}

            {/* Type of University */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControl required>
                <Typography variant="h6">
                  2.13 {t("Type_of_University")} {requireSpan()}
                </Typography>
                <RadioGroup
                  row
                  name="typeOfUniversity"
                  value={values?.typeOfUniversity}
                  onChange={handleChange}
                  sx={{ mt: 2, color: "grey" }}
                >
                  <FormControlLabel
                    value="Affiliating"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Affiliating")}
                    disabled={
                      !formik?.values?.classification?.type
                        ?.isClarificationRequired || status
                    }
                  />
                  <FormControlLabel
                    value="Unitary"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Unitary")}
                    disabled={
                      !formik?.values?.classification?.type
                        ?.isClarificationRequired || status
                    }
                  />
                </RadioGroup>
                {touched.typeOfUniversity && errors.typeOfUniversity && (
                  <Typography color="error" variant="caption">
                    {errors.typeOfUniversity}
                  </Typography>
                )}
              </FormControl>

              {formik?.values?.classification?.type?.isClarificationRequired &&
              !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {formik?.values?.classification?.type?.clarificationMessage}
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="classification.type.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "classification.type.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "classification.type.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "classification.type.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "classification.type.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "classification.type.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.classification?.type
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.classification?.type?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "classification.type.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>

            {/* Specify Specific Type (Discipline) */}

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h6" gutterBottom>
                2.14 {t("Specify_Specific_Type")} ({t("Discipline")}){" "}
                {requireSpan()}
                <HelpTooltip title="If the university is offering 50% and above of the programmes in a specific discipline, then it may opt for the specific discipline manual.# All other universities shall apply under general university manual" />
              </Typography>
              <SelectDropdown
                fullWidth
                // required
                disabled={
                  !formik?.values?.classification?.discipline
                    ?.isClarificationRequired || status
                }
                label={t("select")}
                name="specificType"
                value={values?.specificType}
                onChange={handleChange}
                error={touched.specificType && Boolean(errors.specificType)}
                helperText={touched.specificType && errors.specificType}
                options={programTypesforUniversity}
                sx={styeleTextDropdwon}
              />

              {formik?.values?.classification?.discipline
                ?.isClarificationRequired && !status ? (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      formik?.values?.classification?.discipline
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="Clarification message"
                      multiline
                      rows={2}
                      name="classification.discipline.clarificationResponse"
                      value={
                        getIn(
                          formik.values,
                          "classification.discipline.clarificationResponse"
                        ) || ""
                      }
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        getIn(
                          formik.touched,
                          "classification.discipline.clarificationResponse"
                        ) &&
                          getIn(
                            formik.errors,
                            "classification.discipline.clarificationResponse"
                          )
                      )}
                      helperText={
                        getIn(
                          formik.touched,
                          "classification.discipline.clarificationResponse"
                        ) &&
                        getIn(
                          formik.errors,
                          "classification.discipline.clarificationResponse"
                        )
                      }
                    />
                  </FormControl>
                </>
              ) : formik?.values?.classification?.discipline
                  ?.isClarificationRequired && status ? (
                <CommonMessageBox
                  message={
                    formik?.values?.classification?.discipline
                      ?.clarificationMessage
                  }
                  reply={getIn(
                    formik.values,
                    "classification.discipline.clarificationResponse"
                  )}
                />
              ) : null}
            </Grid>
            {/* 12-15 Student counts */}

            <Grid size={12}>
              <Typography variant="h6" gutterBottom>
                2.15 {t("Number_of_students_on_roll_by_gender")} {requireSpan()}
              </Typography>

              <Box display="flex" gap={2} flexWrap="wrap">
                {[
                  {
                    label: t("Male"),
                    name: "maleStudents",
                    placeholder: "Enter the male count",
                    label1: "male",
                    calrificationName: "maleStudentsClarificationResponse",
                  },
                  {
                    label: t("Female"),
                    name: "femaleStudents",
                    placeholder: "Enter the Female count",
                    label1: "female",
                    calrificationName: "femaleStudentsClarificationResponse",
                  },
                  {
                    label: t("Transgender"),
                    name: "transgenderStudents",
                    placeholder: "Enter the Transgender count",
                    label1: "transgender",
                    calrificationName:
                      "transgenderStudentsClarificationResponse",
                  },
                  {
                    label: t("Total"),
                    name: "totalStudents",
                    label1: "total",
                    disabled: true,
                    calrificationName: "totalStudentsClarificationResponse",
                  },
                ].map(
                  ({
                    label,
                    name,
                    label1,
                    disabled,
                    placeholder,
                    calrificationName,
                  }) => {
                    const selectedGenderOption = genderTypeforUniversity.find(
                      (opt) => opt.value === values.genderSpecific
                    );
                    const selectedGenderLabel = selectedGenderOption
                      ? selectedGenderOption.label
                      : "";

                    // --- 3. Update the disabled logic to use the label ---
                    const isFieldDisabled =
                      disabled ||
                      (name === "maleStudents" &&
                        selectedGenderLabel === "Women's University") ||
                      (name === "femaleStudents" &&
                        selectedGenderLabel === "Men's College");

                    return (
                      <Grid
                        size={{ xs: 6, sm: 3, md: 3 }}
                        key={name}
                        display="flex"
                        flexDirection="column"
                      >
                        <Typography variant="body1" fontWeight={500} mb={0.5}>
                          {label}
                        </Typography>
                        <TextField
                          autoComplete="off"
                          // required
                          type="number"
                          fullWidth
                          name={name}
                          placeholder={placeholder}
                          value={values[name]}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (Number(value) < 0) return;
                            handleChange(e);
                          }}
                          onKeyDown={(e) => {
                            if (
                              e.key === "-" ||
                              e.key === "e" ||
                              e.key === "+"
                            ) {
                              e.preventDefault(); // block "-", "e", "+"
                            }
                          }}
                          // inputProps={{ min: 0 }}
                          onBlur={handleBlur}
                          error={touched[name] && Boolean(errors[name])}
                          helperText={touched[name] && errors[name]}
                          sx={textField}
                          disabled={
                            !formik?.values?.studentEnrollment?.[label1]
                              ?.isClarificationRequired ||
                            status ||
                            disabled ||
                            isFieldDisabled
                          }
                        />

                        {formik?.values?.studentEnrollment?.[label1]
                          ?.isClarificationRequired &&
                        !status &&
                        label1 !== "total" ? (
                          <>
                            <Typography
                              component="div"
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                formik?.values?.studentEnrollment?.[label1]
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="Clarification message"
                                multiline
                                rows={2}
                                name={`studentEnrollment[${label1}].clarificationResponse`}
                                value={
                                  getIn(
                                    formik.values,
                                    `studentEnrollment[${label1}].clarificationResponse`
                                  ) || ""
                                }
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={Boolean(
                                  getIn(
                                    formik.touched,
                                    `studentEnrollment[${label1}].clarificationResponse`
                                  ) &&
                                    getIn(
                                      formik.errors,
                                      `studentEnrollment[${label1}].clarificationResponse`
                                    )
                                )}
                                helperText={
                                  getIn(
                                    formik.touched,
                                    `studentEnrollment[${label1}].clarificationResponse`
                                  ) &&
                                  getIn(
                                    formik.errors,
                                    `studentEnrollment[${label1}].clarificationResponse`
                                  )
                                }
                              />
                            </FormControl>
                          </>
                        ) : formik?.values?.studentEnrollment?.[label1]
                            ?.isClarificationRequired && status ? (
                          <CommonMessageBox
                            message={
                              formik?.values?.studentEnrollment?.[label1]
                                ?.clarificationMessage
                            }
                            reply={getIn(
                              formik.values,
                              `studentEnrollment[${label1}].clarificationResponse`
                            )}
                          />
                        ) : null}
                      </Grid>
                    );
                  }
                )}
              </Box>
            </Grid>

            {/* Previously Accredited */}
            <Grid size={12}>
              <FormControl
                error={
                  touched.previouslyAccredited &&
                  Boolean(errors.previouslyAccredited)
                }
              >
                <Typography variant="h6">
                  2.16 {t("Are_you_previously_accredited_or_not")} &nbsp;
                  <HelpTooltip title="NAAC Accreditation Status" />
                </Typography>
                <RadioGroup
                  disabled={true}
                  row
                  name="previouslyAccredited"
                  value={values?.previouslyAccredited}
                  onChange={handleChange}
                  sx={{ mt: 2, color: "grey" }}
                >
                  <FormControlLabel
                    disabled={true}
                    value="yes"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("Yes")}
                  />
                  <FormControlLabel
                    value="no"
                    control={<Radio sx={{ color: "grey" }} />}
                    label={t("No")}
                    disabled={isPreviouslyAccreditedToggle}
                  />
                </RadioGroup>
                <Grid size={12}>
                  {touched.previouslyAccredited &&
                    errors.previouslyAccredited && (
                      <Typography color="error" variant="caption">
                        {errors.previouslyAccredited}
                      </Typography>
                    )}
                </Grid>
              </FormControl>

              {formik.values?.previouslyAccredited === "yes" && (
                <Box>
                  {formik.values?.previouslyAccreditedYes.map((item, index) => (
                    <Box key={index}>
                      <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                          <TextField
                            disabled={
                              !formik?.values?.accreditationRecords?.[index]
                                ?.cycle?.isClarificationRequired || status
                            }
                            autoComplete="off"
                            // required
                            placeholder="Enter Cycle details"
                            fullWidth
                            name={`previouslyAccreditedYes[${index}].cycle`}
                            value={item.cycle}
                            onInput={(e) => {
                              e.target.value = e.target.value
                                .replace(/[^0-9]/g, "")
                                .slice(0, 5);
                            }}
                            onChange={formik.handleChange}
                            error={
                              !!formik.errors.previouslyAccreditedYes?.[index]
                                ?.cycle
                            }
                            helperText={
                              formik.errors.previouslyAccreditedYes?.[index]
                                ?.cycle
                            }
                            sx={textField}
                          />

                          {formik?.values?.accreditationRecords?.[index]?.cycle
                            ?.isClarificationRequired && !status ? (
                            <>
                              <Typography
                                component="div"
                                color="error"
                                variant="body2"
                                sx={{ wordBreak: "break-word" }}
                              >
                                {
                                  formik?.values?.accreditationRecords?.[index]
                                    ?.cycle?.clarificationMessage
                                }
                              </Typography>

                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label="Clarification message"
                                  multiline
                                  rows={2}
                                  name={`accreditationRecords[${index}].cycle.clarificationResponse`}
                                  value={
                                    getIn(
                                      formik.values,
                                      `accreditationRecords[${index}].cycle.clarificationResponse`
                                    ) || ""
                                  }
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `accreditationRecords[${index}].cycle.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `accreditationRecords[${index}].cycle.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `accreditationRecords[${index}].cycle.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `accreditationRecords[${index}].cycle.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.accreditationRecords?.[index]
                              ?.cycle?.isClarificationRequired && status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.accreditationRecords?.[index]
                                  ?.cycle?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `accreditationRecords[${index}].cycle.clarificationResponse`
                              )}
                            />
                          ) : null}
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                          {/* <TextField
                        autoComplete="off"
                        // required
                        placeholder="Enter Grade"
                        fullWidth
                        name={`previouslyAccreditedYes[${index}].grade`}
                        value={item.grade}
                        onChange={formik.handleChange}
                        error={!!formik.errors.previouslyAccreditedYes?.[index]?.grade}
                        helperText={formik.errors.previouslyAccreditedYes?.[index]?.grade}
                        sx={textField}
                      /> */}
                          <SelectDropdown
                            disabled={
                              !formik?.values?.accreditationRecords?.[index]
                                ?.grade?.isClarificationRequired || status
                            }
                            fullWidth
                            // required
                            label="Select Grade"
                            name={`previouslyAccreditedYes[${index}].grade`}
                            value={
                              formik.values.previouslyAccreditedYes?.[index]
                                ?.grade || ""
                            }
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(
                              formik.touched.previouslyAccreditedYes?.[index]
                                ?.grade &&
                                formik.errors.previouslyAccreditedYes?.[index]
                                  ?.grade
                            )}
                            helperText={
                              formik.touched.previouslyAccreditedYes?.[index]
                                ?.grade &&
                              formik.errors.previouslyAccreditedYes?.[index]
                                ?.grade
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

                          {formik?.values?.accreditationRecords?.[index]?.grade
                            ?.isClarificationRequired && !status ? (
                            <>
                              <Typography
                                component="div"
                                color="error"
                                variant="body2"
                                sx={{ wordBreak: "break-word" }}
                              >
                                {
                                  formik?.values?.accreditationRecords?.[index]
                                    ?.grade?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label="Clarification message"
                                  multiline
                                  rows={2}
                                  name={`accreditationRecords[${index}].grade.clarificationResponse`}
                                  value={
                                    getIn(
                                      formik.values,
                                      `accreditationRecords[${index}].grade.clarificationResponse`
                                    ) || ""
                                  }
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `accreditationRecords[${index}].grade.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `accreditationRecords[${index}].grade.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `accreditationRecords[${index}].grade.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `accreditationRecords[${index}].grade.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.accreditationRecords?.[index]
                              ?.grade?.isClarificationRequired && status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.accreditationRecords?.[index]
                                  ?.grade?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `accreditationRecords[${index}].grade.clarificationResponse`
                              )}
                            />
                          ) : null}
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                          <TextField
                            disabled={
                              !formik?.values?.accreditationRecords?.[index]
                                ?.cgpa?.isClarificationRequired || status
                            }
                            autoComplete="off"
                            // required
                            placeholder="Enter CGPA"
                            fullWidth
                            name={`previouslyAccreditedYes[${index}].cgpa`}
                            value={item.cgpa}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (/^\d{0,1}(\.\d{0,2})?$/.test(val)) {
                                formik.setFieldValue(
                                  `previouslyAccreditedYes[${index}].cgpa`,
                                  val
                                );
                              }
                            }}
                            error={
                              !!formik.errors.previouslyAccreditedYes?.[index]
                                ?.cgpa
                            }
                            helperText={
                              formik.errors.previouslyAccreditedYes?.[index]
                                ?.cgpa
                            }
                            sx={textField}
                          />

                          {formik?.values?.accreditationRecords?.[index]?.cgpa
                            ?.isClarificationRequired && !status ? (
                            <>
                              <Typography
                                component="div"
                                color="error"
                                variant="body2"
                                sx={{ wordBreak: "break-word" }}
                              >
                                {
                                  formik?.values?.accreditationRecords?.[index]
                                    ?.cgpa?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label="Clarification message"
                                  multiline
                                  rows={2}
                                  name={`accreditationRecords[${index}].cgpa.clarificationResponse`}
                                  value={
                                    getIn(
                                      formik.values,
                                      `accreditationRecords[${index}].cgpa.clarificationResponse`
                                    ) || ""
                                  }
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `accreditationRecords[${index}].cgpa.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `accreditationRecords[${index}].cgpa.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `accreditationRecords[${index}].cgpa.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `accreditationRecords[${index}].cgpa.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.accreditationRecords?.[index]
                              ?.cgpa?.isClarificationRequired && status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.accreditationRecords?.[index]
                                  ?.cgpa?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `accreditationRecords[${index}].cgpa.clarificationResponse`
                              )}
                            />
                          ) : null}
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} mt={2}>
                          <DatePicker
                            disabled={
                              !formik?.values?.accreditationRecords?.[index]
                                ?.declarationDate?.isClarificationRequired ||
                              status
                            }
                            label="Date of Declaration"
                            name={`previouslyAccreditedYes[${index}].declarationDate`}
                            value={
                              item.declarationDate
                                ? dayjs(item.declarationDate)
                                : null
                            }
                            onChange={(value) => {
                              const field = `previouslyAccreditedYes[${index}].declarationDate`;
                              setFieldValue(field, value);
                              setFieldTouched(field, true, true); // mark as touched
                            }}
                            slotProps={{
                              textField: {
                                require: true,
                                helperText:
                                  formik.touched.previouslyAccreditedYes?.[
                                    index
                                  ]?.declarationDate &&
                                  formik.errors.previouslyAccreditedYes?.[index]
                                    ?.declarationDate
                                    ? formik.errors.previouslyAccreditedYes[
                                        index
                                      ].declarationDate
                                    : " ",
                                error: Boolean(
                                  formik.touched.previouslyAccreditedYes?.[
                                    index
                                  ]?.declarationDate &&
                                    formik.errors.previouslyAccreditedYes?.[
                                      index
                                    ]?.declarationDate
                                ),
                                onblur: handleBlur,
                                size: "small",
                                style: textField,
                              },
                            }}
                            minDate={minYear}
                            maxDate={maxDate}
                          />

                          {formik?.values?.accreditationRecords?.[index]
                            ?.declarationDate?.isClarificationRequired &&
                          !status ? (
                            <>
                              <Typography
                                component="div"
                                color="error"
                                variant="body2"
                                sx={{ wordBreak: "break-word" }}
                              >
                                {
                                  formik?.values?.accreditationRecords?.[index]
                                    ?.declarationDate?.clarificationMessage
                                }
                              </Typography>
                              <FormControl component="fieldset" fullWidth>
                                <TextField
                                  sx={textAreaStyle}
                                  label="Clarification message"
                                  multiline
                                  rows={2}
                                  name={`accreditationRecords[${index}].declarationDate.clarificationResponse`}
                                  value={
                                    getIn(
                                      formik.values,
                                      `accreditationRecords[${index}].declarationDate.clarificationResponse`
                                    ) || ""
                                  }
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  error={Boolean(
                                    getIn(
                                      formik.touched,
                                      `accreditationRecords[${index}].declarationDate.clarificationResponse`
                                    ) &&
                                      getIn(
                                        formik.errors,
                                        `accreditationRecords[${index}].declarationDate.clarificationResponse`
                                      )
                                  )}
                                  helperText={
                                    getIn(
                                      formik.touched,
                                      `accreditationRecords[${index}].declarationDate.clarificationResponse`
                                    ) &&
                                    getIn(
                                      formik.errors,
                                      `accreditationRecords[${index}].declarationDate.clarificationResponse`
                                    )
                                  }
                                />
                              </FormControl>
                            </>
                          ) : formik?.values?.accreditationRecords?.[index]
                              ?.declarationDate?.isClarificationRequired &&
                            status ? (
                            <CommonMessageBox
                              message={
                                formik?.values?.accreditationRecords?.[index]
                                  ?.declarationDate?.clarificationMessage
                              }
                              reply={getIn(
                                formik.values,
                                `accreditationRecords[${index}].declarationDate.clarificationResponse`
                              )}
                            />
                          ) : null}
                        </Grid>

                        {/* <Grid size={12}>
                        {index ===
                          values?.previouslyAccreditedYes.length - 1 && (
                          <Box>
                            <Grid
                              container
                              spacing={4}
                              justifyContent={"center"}
                              alignItems={"center"}
                            >
                              {values?.previouslyAccreditedYes.length < 10 && (
                                <Grid>
                                  <IconButton
                                    color="primary"
                                    onClick={handleAdd}
                                  >
                                    <AddIcon />
                                  </IconButton>
                                </Grid>
                              )}
                              {index !== 0 && (
                                <Grid>
                                  <IconButton
                                    onClick={() => handleRemove(index)}
                                    color="error"
                                  >
                                    <DeleteIcon />
                                  </IconButton>
                                </Grid>
                              )}
                            </Grid>
                          </Box>
                        )}
                      </Grid> */}
                      </Grid>
                    </Box>
                  ))}
                </Box>
              )}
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
          </Grid>
        </Container>
      </form>
    </Box>
  );
}
