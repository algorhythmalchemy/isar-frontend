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
import { useFormik } from "formik";
import {
  handleGeneralInfo,
  setBasicDetailsUni,
  handleGeneralInfoUni,
} from "../formikHelpers";
import Button from "@mui/material/Button";
import { useAuth } from "@/context/AuthContext";
import dayjs from "dayjs";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";

export default function GeneralInformation({
  previewData,
  clarificationId,
  requireToUpadte,
  onUpdate,
}) {
  const theme = useTheme();
  const { notify } = useNotifier();
  const dispatch = useDispatch();
  const { userInfo } = useAuth();

  const userRegId = userInfo?.family_name;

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

  const [isNatureByManagement, setIsNatureByManagement] = useState({});
  const [natureByManagementType, setNatureByManagementType] = useState({});
  const [isAisheCertificateDocument, setIsAisheCertificateDocument] = useState(
    {}
  );
  const [isAccreditationRecords, setIsAccreditationRecords] = useState([]);
  const [isMinorityStatus, setIsMinorityStatus] = useState({});
  const [isInstitutionDetails, setIsInstitutionDetails] = useState({});
  const [isCommunicationDetails, setIsCommunicationDetails] = useState({});
  const [isStudentEnrollment, setIsStudentEnrollment] = useState({});
  const [isPreviousAccreditation, setIsPreviousAccreditation] = useState([]);
  const [isClassification, setIsClassification] = useState({});
  const [isQualityAssuranceDetails, setIsQualityAssuranceDetails] = useState(
    {}
  );

  const formik = useFormik({
    initialValues: {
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
    validationSchema: fallbackSchema,
    onSubmit: (values) => {
      // console.log(values);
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

  useEffect(() => {
    if (requireToUpadte && Object.keys(requireToUpadte).length !== 0) {
      setIsNatureByManagement(
        requireToUpadte?.classification?.natureByManagement
      );
      setNatureByManagementType(requireToUpadte?.classification?.type);
      setIsAisheCertificateDocument(
        requireToUpadte?.institutionDetails?.aisheCertificateDocument
      );
      setIsAccreditationRecords(
        requireToUpadte?.previousAccreditation?.accreditationRecords
      );
      setIsInstitutionDetails(requireToUpadte?.institutionDetails);
      setIsCommunicationDetails(requireToUpadte?.communicationDetails);
      setIsStudentEnrollment(requireToUpadte?.studentEnrollment);
      setIsPreviousAccreditation(
        requireToUpadte?.previousAccreditation?.accreditationRecords
      );
      setIsClassification(requireToUpadte?.classification);
      setIsQualityAssuranceDetails(requireToUpadte?.qualityAssuranceDetails);
      setIsMinorityStatus(requireToUpadte?.minorityStatus);
    }
  }, [requireToUpadte]);

  const UpdateMeassageResponse = async () => {
    const payload = {
      institutionDetails: {
        name: {
          clarificationMessage:
            isInstitutionDetails?.name?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.name?.isClarificationRequired,
          clarificationResponse:
            formik.values.universityNameClarificationResponse,
        },
        aisheCertificateDocument: {
          clarificationMessage:
            isInstitutionDetails?.aisheCertificateDocument
              ?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.aisheCertificateDocument
              ?.isClarificationRequired,
          clarificationResponse:
            formik.values.aisheCertificateClarificationResponse,
        },
        addressLine1: {
          clarificationMessage:
            isInstitutionDetails?.addressLine1?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.addressLine1?.isClarificationRequired,
          clarificationResponse:
            formik.values.addressLine1ClarificationResponse,
        },
        addressLine2: {
          clarificationMessage:
            isInstitutionDetails?.addressLine2?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.addressLine2?.isClarificationRequired,
          clarificationResponse:
            formik.values.addressLine2ClarificationResponse,
        },
        townOrCity: {
          clarificationMessage:
            isInstitutionDetails?.townOrCity?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.isClarificationRequired
              ?.isClarificationRequired,
          clarificationResponse: formik.values.cityClarificationResponse,
        },
        district: {
          clarificationMessage:
            isInstitutionDetails?.district?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.district?.isClarificationRequired,
          clarificationResponse: formik.values.districtClarificationResponse,
        },
        state: {
          clarificationMessage:
            isInstitutionDetails?.state?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.state?.isClarificationRequired,
          clarificationResponse: formik.values.stateClarificationResponse,
        },
        pincode: {
          clarificationMessage:
            isInstitutionDetails?.pincode?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.pincode?.isClarificationRequired,
          clarificationResponse: formik.values.pincodeClarificationResponse,
        },
        locationType: {
          clarificationMessage:
            isInstitutionDetails?.locationType?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.locationType?.isClarificationRequired,
          clarificationResponse: formik.values.locationClarificationResponse,
        },
        websiteUrl: {
          clarificationMessage:
            isInstitutionDetails?.websiteUrl?.clarificationMessage,
          isClarificationRequired:
            isInstitutionDetails?.websiteUrl?.isClarificationRequired,
          clarificationResponse: formik.values.websiteClarificationResponse,
        },
      },
      communicationDetails: {
        headOfInstitution: {
          clarificationMessage:
            isCommunicationDetails?.headOfInstitution?.clarificationMessage,
          isClarificationRequired:
            isCommunicationDetails?.headOfInstitution?.isClarificationRequired,
          clarificationResponse:
            formik.values.instiHeadNameClarificationResponse,
        },
        headDesignation: {
          clarificationMessage:
            isCommunicationDetails?.headDesignation?.clarificationMessage,
          isClarificationRequired:
            isCommunicationDetails?.headDesignation?.isClarificationRequired,
          clarificationResponse:
            formik.values.instiDesignationClarificationResponse,
        },
        alternateMobileNumber: {
          clarificationMessage:
            isCommunicationDetails?.alternateMobileNumber?.clarificationMessage,
          isClarificationRequired:
            isCommunicationDetails?.alternateMobileNumber
              ?.isClarificationRequired,
          clarificationResponse:
            formik.values.instiAlternateMobileClarificationResponse,
        },
        alternateEmailId: {
          clarificationMessage:
            isCommunicationDetails?.alternateEmailId?.clarificationMessage,
          isClarificationRequired:
            isCommunicationDetails?.alternateEmailId?.isClarificationRequired,
          clarificationResponse:
            formik.values.instiAlternateEmailClarificationResponse,
        },
      },
      qualityAssuranceDetails: {
        iqacDirectorName: {
          clarificationMessage:
            isQualityAssuranceDetails?.iqacDirectorName?.clarificationMessage,
          isClarificationRequired:
            isQualityAssuranceDetails?.iqacDirectorName
              ?.isClarificationRequired,
          clarificationResponse: formik.values.iqacNameClarificationResponse,
        },
        directorDesignation: {
          clarificationMessage:
            isQualityAssuranceDetails?.directorDesignation
              ?.clarificationMessage,
          isClarificationRequired:
            isQualityAssuranceDetails?.directorDesignation
              ?.isClarificationRequired,
          clarificationResponse:
            formik.values.iqacDesignationClarificationResponse,
        },
        primaryMobileNumber: {
          clarificationMessage:
            isQualityAssuranceDetails?.primaryMobileNumber
              ?.clarificationMessage,
          isClarificationRequired:
            isQualityAssuranceDetails?.primaryMobileNumber
              ?.isClarificationRequired,
          clarificationResponse: formik.values.iqacMobileClarificationResponse,
        },
        alternateMobileNumber: {
          clarificationMessage:
            isQualityAssuranceDetails?.alternateMobileNumber
              ?.clarificationMessage,
          isClarificationRequired:
            isQualityAssuranceDetails?.alternateMobileNumber
              ?.isClarificationRequired,
          clarificationResponse:
            formik.values.iqacAlternateMobileClarificationResponse,
        },
        officialEmailId: {
          clarificationMessage:
            isQualityAssuranceDetails?.officialEmailId?.clarificationMessage,
          isClarificationRequired:
            isQualityAssuranceDetails?.officialEmailId?.isClarificationRequired,
          clarificationResponse: formik.values.iqacEmailClarificationResponse,
        },
        alternateEmailId: {
          clarificationMessage:
            isQualityAssuranceDetails?.alternateEmailId?.clarificationMessage,
          isClarificationRequired:
            isQualityAssuranceDetails?.alternateEmailId
              ?.isClarificationRequired,
          clarificationResponse:
            formik.values.iqacAlternateEmailClarificationResponse,
        },
      },
      classification: {
        natureByAct: {
          clarificationMessage:
            isClassification?.natureByAct?.clarificationMessage,
          isClarificationRequired:
            isClassification?.natureByAct?.isClarificationRequired,
          clarificationResponse:
            formik.values.natureOfUniversityActClarificationResponse,
        },
        specialStatus: {
          clarificationMessage:
            isClassification?.specialStatus?.clarificationMessage,
          isClarificationRequired:
            isClassification?.specialStatus?.isClarificationRequired,
          clarificationResponse:
            formik.values.specialStatusClarificationResponse,
        },
        natureByManagement: {
          clarificationMessage:
            isClassification?.natureByManagement?.clarificationMessage,
          isClarificationRequired:
            isClassification?.natureByManagement?.isClarificationRequired,
          clarificationResponse:
            formik.values.natureByManagementClarificationResponse,
        },
        genderClassification: {
          clarificationMessage:
            isClassification?.genderClassification?.clarificationMessage,
          isClarificationRequired:
            isClassification?.genderClassification?.isClarificationRequired,
          clarificationResponse:
            formik.values.genderSpecificClarificationResponse,
        },
        type: {
          clarificationMessage: isClassification?.type?.clarificationMessage,
          isClarificationRequired:
            isClassification?.type?.isClarificationRequired,
          clarificationResponse:
            formik?.values?.typeOfUniversityClarificationResponse,
        },
        discipline: {
          clarificationMessage:
            isClassification?.discipline?.clarificationMessage,
          isClarificationRequired:
            isClassification?.discipline?.isClarificationRequired,
          clarificationResponse:
            formik?.values?.specificTypeClarificationResponse,
        },
      },

      minorityStatus: {
        minorityCertificateDocument: {
          clarificationMessage:
            isMinorityStatus?.minorityCertificateDocument?.clarificationMessage,
          isClarificationRequired:
            isMinorityStatus?.minorityCertificateDocument
              ?.isClarificationRequired,
          clarificationResponse:
            formik.values.minorityStatusClarificationResponse,
        },
      },
      studentEnrollment: {
        male: {
          clarificationMessage: isStudentEnrollment?.male?.clarificationMessage,
          isClarificationRequired:
            isStudentEnrollment?.minorityCertificateDocument
              ?.isClarificationRequired,
          clarificationResponse:
            formik.values.maleStudentsClarificationResponse,
        },
        female: {
          clarificationMessage:
            isStudentEnrollment?.female?.clarificationMessage,
          isClarificationRequired:
            isStudentEnrollment?.minorityCertificateDocument
              ?.isClarificationRequired,
          clarificationResponse:
            formik.values.femaleStudentsClarificationResponse,
        },
        transgender: {
          clarificationMessage:
            isStudentEnrollment?.transgender?.clarificationMessage,
          isClarificationRequired:
            isStudentEnrollment?.transgender?.isClarificationRequired,
          clarificationResponse:
            formik.values.transgenderStudentsClarificationResponse,
        },
        total: {
          clarificationMessage:
            isStudentEnrollment?.total?.clarificationMessage,
          isClarificationRequired:
            isStudentEnrollment?.total?.isClarificationRequired,
          clarificationResponse:
            formik.values.totalStudentsClarificationResponse,
        },
      },
      previousAccreditation: {
        accreditationRecords: formik?.values?.previouslyAccreditedYes?.map(
          (item, index) => ({
            cycle: {
              clarificationResponse: item?.cycleClarificationResponse,
            },
            grade: {
              clarificationResponse: item?.gradeClarificationResponse,
            },
            cgpa: {
              clarificationResponse: item?.cgpaClarificationResponse,
            },
            declarationDate: {
              clarificationResponse: item?.declarationDateClarificationResponse,
            },
          })
        ),
      },
    };
    try {
      if (clarificationId === undefined) {
        throw new Error("clarification ID is required");
      }
      const data = await submitStep2UniversityStatus(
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

  return (
    <Box>
      <FeildShower
        title="2. General Details"
        answered={answered}
        total={total}
      />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2} rowGap={3}>
          <Grid size={12}>
            <Typography variant="h6">
              2.1 Name of the University {requireSpan()}
              <HelpTooltip title="(This is the authorized name under which the institution is recognized and functioning)" />
            </Typography>
            <TextField
              autoComplete="off"
              disabled={!isInstitutionDetails.name?.isClarificationRequired}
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
            {isInstitutionDetails.name?.isClarificationRequired && (
              <>
                <Typography color="error" variant="body2" mt={1}>
                  {isInstitutionDetails.name.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="universityNameClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.universityNameClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "universityNameClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="h6">2.2 AISHE ID</Typography>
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
                !isInstitutionDetails.aisheCertificateDocument
                  ?.isClarificationRequired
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

            {isInstitutionDetails.aisheCertificateDocument
              ?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {
                    isInstitutionDetails.aisheCertificateDocument
                      .clarificationMessage
                  }
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="aisheCertificateClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.aisheCertificateClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "aisheCertificateClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">2.3 Address Line 1</Typography>
            <TextField
              // disabled={true}
              disabled={
                !isInstitutionDetails.addressLine1?.isClarificationRequired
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
            {isInstitutionDetails.addressLine1?.isClarificationRequired && (
              <>
                <FormControl component="fieldset" fullWidth>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {isInstitutionDetails.addressLine1.clarificationMessage}
                  </Typography>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="addressLine1ClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.addressLine1ClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "addressLine1ClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>

          {/* Address Line 2 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              Address Line 2 <span style={{ color: "grey" }}>(optional)</span>
            </Typography>
            <TextField
              // disabled={true}
              disabled={
                !isInstitutionDetails.addressLine2?.isClarificationRequired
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
            {isInstitutionDetails.addressLine2?.isClarificationRequired && (
              <>
                <FormControl component="fieldset" fullWidth>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {isInstitutionDetails.addressLine2.clarificationMessage}
                  </Typography>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="addressLine2ClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.addressLine2ClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "addressLine2ClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>

          {/* State/UT */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">State/UT</Typography>

            <SelectDropdown
              // disabled={true}
              disabled={!isInstitutionDetails.state?.isClarificationRequired}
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
            {isInstitutionDetails.state?.isClarificationRequired && (
              <>
                <FormControl component="fieldset" fullWidth>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {isInstitutionDetails.state.clarificationMessage}
                  </Typography>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="stateClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.stateClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "stateClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>

          {/* District */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">District</Typography>

            <SelectDropdown
              disabled={!isInstitutionDetails.district?.isClarificationRequired}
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
            {isInstitutionDetails.district?.isClarificationRequired && (
              <>
                <FormControl component="fieldset" fullWidth>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {isInstitutionDetails.district.clarificationMessage}
                  </Typography>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="districtClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.districtClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "districtClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>

          {/* Town/City */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">Town/City</Typography>
            <TextField
              autoComplete="off"
              disabled={
                !isInstitutionDetails.townOrCity?.isClarificationRequired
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
            {isInstitutionDetails.townOrCity?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isInstitutionDetails.townOrCity.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="cityClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.cityClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "cityClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>

          {/* Pincode */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6">Pincode</Typography>
            <TextField
              disabled={!isInstitutionDetails.pincode?.isClarificationRequired}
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
            {isInstitutionDetails.pincode?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isInstitutionDetails.pincode.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="pincodeClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.pincodeClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "pincodeClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>

          <Grid size={12}>
            <FormControl>
              <Typography variant="h6">
                2.4 Location (Type) {requireSpan()}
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
                          !isInstitutionDetails.locationType
                            ?.isClarificationRequired
                        }
                        sx={{ color: "grey" }}
                      />
                    }
                    label={loc}
                  />
                ))}
              </RadioGroup>

              {isInstitutionDetails.locationType?.isClarificationRequired && (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {isInstitutionDetails.locationType.clarificationMessage}
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="clarification message"
                      name="locationClarificationResponse"
                      multiline
                      rows={2} // You can adjust this number based on the desired height
                      value={formik.values.locationClarificationResponse}
                      onChange={(e) => {
                        formik.setFieldValue(
                          "locationClarificationResponse",
                          e.target.value
                        );
                      }}
                    />
                  </FormControl>
                </>
              )}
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
              2.5 Website URL {requireSpan()}
            </Typography>
            <TextField
              autoComplete="off"
              disabled={
                !isInstitutionDetails.websiteUrl?.isClarificationRequired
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
            {isInstitutionDetails.websiteUrl?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isInstitutionDetails.websiteUrl.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="websiteClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.websiteClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "websiteClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>
          {/* Communication Details */}
          <Grid size={12}>
            <Box border={1} p={2} borderRadius={2}>
              <Grid container spacing={2} rowGap={4}>
                <Grid size={12}>
                  <Typography variant="h6">
                    2.6 Communication Details
                  </Typography>
                </Grid>
                {/* Head Name */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Name of the Head of the Institution
                  </Typography>
                  <TextField
                    disabled={
                      !isCommunicationDetails?.headOfInstitution
                        ?.isClarificationRequired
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

                  {isCommunicationDetails?.headOfInstitution
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isCommunicationDetails?.headOfInstitution
                            ?.clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="instiHeadNameClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={
                            formik.values.instiHeadNameClarificationResponse
                          }
                          onChange={(e) => {
                            formik.setFieldValue(
                              "instiHeadNameClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>

                {/* Designation */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Designation
                  </Typography>
                  <TextField
                    disabled={
                      !isCommunicationDetails?.headDesignation
                        ?.isClarificationRequired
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
                      formik.touched.instiDesignation && errors.instiDesignation
                    }
                    placeholder="Enter the Designation"
                    sx={textField}
                  />
                  {isCommunicationDetails.headDesignation
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isCommunicationDetails.headDesignation
                            ?.clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="instiDesignationClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={
                            formik.values.instiDesignationClarificationResponse
                          }
                          onChange={(e) => {
                            formik.setFieldValue(
                              "instiDesignationClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>

                {/* Registered Mobile Number (with +91 and divider) */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Registered Mobile Number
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
                    Alternate Number (Optional)
                  </Typography>
                  <TextField
                    fullWidth
                    name="instiAlternateMobile"
                    autoComplete="off"
                    value={formik.values?.instiAlternateMobile}
                    onChange={(e) => {
                      const onlyNums = e.target.value.replace(/\D/g, ""); // remove non-digits
                      if (onlyNums.length <= 10) {
                        formik.setFieldValue("instiAlternateMobile", onlyNums);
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
                      !isCommunicationDetails.alternateMobileNumber
                        ?.isClarificationRequired
                    }
                  />
                  {isCommunicationDetails.alternateMobileNumber
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isCommunicationDetails.alternateMobileNumber
                            ?.clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="instiAlternateMobileClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={
                            formik.values
                              .instiAlternateMobileClarificationResponse
                          }
                          onChange={(e) => {
                            formik.setFieldValue(
                              "instiAlternateMobileClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>

                {/* Registered Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" mb={1}>
                    Registered Official e-mail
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
                    Alternate e-mail (Optional)
                  </Typography>
                  <TextField
                    disabled={
                      !isCommunicationDetails?.alternateEmailId
                        ?.isClarificationRequired
                    }
                    fullWidth
                    name="instiAlternateEmail"
                    autoComplete="off"
                    value={formik.values?.instiAlternateEmail}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={Boolean(
                      touched.instiAlternateEmail && errors.instiAlternateEmail
                    )}
                    helperText={
                      touched.instiAlternateEmail && errors.instiAlternateEmail
                    }
                    placeholder="Enter alternate Email-id"
                    sx={textField}
                  />
                  {isCommunicationDetails.alternateEmailId
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isCommunicationDetails.alternateEmailId
                            .clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="instiAlternateEmailClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={
                            formik.values
                              .instiAlternateEmailClarificationResponse
                          }
                          onChange={(e) => {
                            formik.setFieldValue(
                              "instiAlternateEmailClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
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
                    2.7 Name of the IQAC Director {requireSpan()}
                  </Typography>
                  <TextField
                    autoComplete="off"
                    disabled={
                      !isQualityAssuranceDetails.iqacDirectorName
                        ?.isClarificationRequired
                    }
                    // required
                    fullWidth
                    placeholder="Name of the IQAC Director"
                    name="iqacName"
                    value={formik.values?.iqacName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.iqacName && Boolean(formik.errors.iqacName)
                    }
                    helperText={formik.touched.iqacName && errors.iqacName}
                    sx={textField}
                  />
                  {isQualityAssuranceDetails.iqacDirectorName
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isQualityAssuranceDetails.iqacDirectorName
                            ?.clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="iqacNameClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={formik.values.iqacNameClarificationResponse}
                          onChange={(e) => {
                            formik.setFieldValue(
                              "iqacNameClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>

                {/* 2. Designation */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Designation {requireSpan()}
                  </Typography>
                  <TextField
                    disabled={
                      !isQualityAssuranceDetails.directorDesignation
                        ?.isClarificationRequired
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
                  {isQualityAssuranceDetails.directorDesignation
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isQualityAssuranceDetails.directorDesignation
                            .clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="iqacDesignationClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={
                            formik.values.iqacDesignationClarificationResponse
                          }
                          onChange={(e) => {
                            formik.setFieldValue(
                              "iqacDesignationClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>

                {/* 3. Mobile Number */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Mobile Number {requireSpan()}
                  </Typography>
                  <TextField
                    disabled={
                      !isQualityAssuranceDetails.primaryMobileNumber
                        ?.isClarificationRequired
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
                    helperText={formik.touched.iqacMobile && errors.iqacMobile}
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
                  {isQualityAssuranceDetails.primaryMobileNumber
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isQualityAssuranceDetails.primaryMobileNumber
                            .clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="iqacMobileClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={formik.values.iqacMobileClarificationResponse}
                          onChange={(e) => {
                            formik.setFieldValue(
                              "iqacMobileClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>

                {/* 4. Alternate Mobile */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Alternate Number
                  </Typography>
                  <TextField
                    disabled={
                      !isQualityAssuranceDetails.alternateMobileNumber
                        ?.isClarificationRequired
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
                      touched.iqacAlternateMobile && errors.iqacAlternateMobile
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
                  {isQualityAssuranceDetails.alternateMobileNumber
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isQualityAssuranceDetails.alternateMobileNumber
                            .clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="iqacAlternateMobileClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={
                            formik.values
                              .iqacAlternateMobileClarificationResponse
                          }
                          onChange={(e) => {
                            formik.setFieldValue(
                              "iqacAlternateMobileClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>

                {/* 5. Official Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Official e-mail {requireSpan()}
                  </Typography>
                  <TextField
                    disabled={
                      !isQualityAssuranceDetails.officialEmailId
                        ?.isClarificationRequired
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
                  {isQualityAssuranceDetails.officialEmailId
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isQualityAssuranceDetails.officialEmailId
                            .clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="iqacEmailClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={formik.values.iqacEmailClarificationResponse}
                          onChange={(e) => {
                            formik.setFieldValue(
                              "iqacEmailClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>

                {/* 6. Alternate Email */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h6" gutterBottom>
                    Alternate e-mail
                  </Typography>
                  <TextField
                    disabled={
                      !isQualityAssuranceDetails.alternateEmailId
                        ?.isClarificationRequired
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
                  {isQualityAssuranceDetails.alternateEmailId
                    ?.isClarificationRequired && (
                    <>
                      <Typography
                        component="div"
                        color="error"
                        variant="body2"
                        sx={{ wordBreak: "break-word" }}
                      >
                        {
                          isQualityAssuranceDetails.alternateEmailId
                            .clarificationMessage
                        }
                      </Typography>
                      <FormControl component="fieldset" fullWidth>
                        <TextField
                          sx={textAreaStyle}
                          label="clarification message"
                          name="iqacAlternateEmailClarificationResponse"
                          multiline
                          rows={2} // You can adjust this number based on the desired height
                          value={
                            formik.values
                              .iqacAlternateEmailClarificationResponse
                          }
                          onChange={(e) => {
                            formik.setFieldValue(
                              "iqacAlternateEmailClarificationResponse",
                              e.target.value
                            );
                          }}
                        />
                      </FormControl>
                    </>
                  )}
                </Grid>
              </Grid>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">
              2.8 Nature of the University (Established as per Act){" "}
              {requireSpan()}
            </Typography>
            <SelectDropdown
              fullWidth
              // required
              disabled={!isClassification.natureByAct?.isClarificationRequired}
              label={"Select"}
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
            {isClassification.natureByAct?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isClassification.natureByAct.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="natureOfUniversityActClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={
                      formik.values.natureOfUniversityActClarificationResponse
                    }
                    onChange={(e) => {
                      formik.setFieldValue(
                        "natureOfUniversityActClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6">2.9 Special Status (If any) </Typography>
            <SelectDropdown
              disabled={
                !isClassification.specialStatus?.isClarificationRequired
              }
              fullWidth
              label={"Select"}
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
            {isClassification?.specialStatus?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isClassification?.specialStatus.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="specialStatusClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.specialStatusClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "specialStatusClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.10 Nature of the University (by Management) {requireSpan()}
            </Typography>
            <SelectDropdown
              disabled={
                !isClassification.natureByManagement?.isClarificationRequired
              }
              fullWidth
              // required
              label={"Select"}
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
            {isClassification.natureByManagement?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isClassification.natureByManagement?.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="natureByManagementClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={
                      formik.values.natureByManagementClarificationResponse
                    }
                    onChange={(e) => {
                      formik.setFieldValue(
                        "natureByManagementClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.11 Specify the University by Gender {requireSpan()}
            </Typography>
            <SelectDropdown
              disabled={
                !isClassification.genderClassification?.isClarificationRequired
              }
              fullWidth
              // required
              label={"Select"}
              name={"genderSpecific"}
              value={values["genderSpecific"]}
              onChange={handleChange}
              onBlur={formik.handleBlur}
              error={
                touched["genderSpecific"] && Boolean(errors["genderSpecific"])
              }
              helperText={touched["genderSpecific"] && errors["genderSpecific"]}
              options={genderTypeforUniversity}
              sx={styeleTextDropdwon}
            />
            {isClassification.genderClassification?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isClassification.genderClassification.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="genderSpecificClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    value={formik.values.genderSpecificClarificationResponse}
                    onChange={(e) => {
                      formik.setFieldValue(
                        "genderSpecificClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>

          {/* Minority Status */}
          <Grid size={12}>
            <FormControl>
              <Typography variant="h6">
                2.12 Minority Status of the University {requireSpan()}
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
                  label="Yes"
                  disabled={
                    !isMinorityStatus.minorityInstitution
                      ?.isClarificationRequired
                  }
                />
                <FormControlLabel
                  value="no"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="No"
                  disabled={
                    !isMinorityStatus.minorityInstitution
                      ?.isClarificationRequired
                  }
                />
              </RadioGroup>
              {isMinorityStatus.minorityInstitution
                ?.isClarificationRequired && (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {isMinorityStatus.minorityInstitution.clarificationMessage}
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="clarification message"
                      name="minorityStatusClarificationResponse"
                      multiline
                      rows={2} // You can adjust this number based on the desired height
                      value={formik.values.minorityStatusClarificationResponse}
                      onChange={(e) => {
                        formik.setFieldValue(
                          "minorityStatusClarificationResponse",
                          e.target.value
                        );
                      }}
                    />
                  </FormControl>
                </>
              )}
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
                  !isMinorityStatus.minorityCertificateDocument
                    ?.isClarificationRequired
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
              {isMinorityStatus.minorityCertificateDocument
                ?.isClarificationRequired && (
                <>
                  <Typography
                    component="div"
                    color="error"
                    variant="body2"
                    sx={{ wordBreak: "break-word" }}
                  >
                    {
                      isMinorityStatus.minorityCertificateDocument
                        ?.clarificationMessage
                    }
                  </Typography>
                  <FormControl component="fieldset" fullWidth>
                    <TextField
                      sx={textAreaStyle}
                      label="clarification message"
                      name="minorityStatusYesClarificationResponse"
                      multiline
                      rows={2} // You can adjust this number based on the desired height
                      value={
                        formik.values.minorityStatusYesClarificationResponse
                      }
                      onChange={(e) => {
                        formik.setFieldValue(
                          "minorityStatusYesClarificationResponse",
                          e.target.value
                        );
                      }}
                    />
                  </FormControl>
                </>
              )}
            </Grid>
          )}

          {/* Type of University */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl required>
              <Typography variant="h6">
                2.13 Type of University {requireSpan()}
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
                  label="Affiliating"
                  disabled={!isClassification?.type?.isClarificationRequired}
                />
                <FormControlLabel
                  value="Unitary"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="Unitary"
                  disabled={!isClassification?.type?.isClarificationRequired}
                />
              </RadioGroup>
              {touched.typeOfUniversity && errors.typeOfUniversity && (
                <Typography color="error" variant="caption">
                  {errors.typeOfUniversity}
                </Typography>
              )}
            </FormControl>

            {isClassification?.type?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isClassification?.type?.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="typeOfUniversityClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    onChange={(e) => {
                      formik.setFieldValue(
                        "typeOfUniversityClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>

          {/* Specify Specific Type (Discipline) */}

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" gutterBottom>
              2.14 Specify Specific Type (Discipline) {requireSpan()}
              <HelpTooltip title="If the university is offering 50% and above of the programmes in a specific discipline, then it may opt for the specific discipline manual.# All other universities shall apply under general university manual" />
            </Typography>
            <SelectDropdown
              fullWidth
              // required
              disabled={!isClassification?.discipline?.isClarificationRequired}
              label="Select"
              name="specificType"
              value={values?.specificType}
              onChange={handleChange}
              error={touched.specificType && Boolean(errors.specificType)}
              helperText={touched.specificType && errors.specificType}
              options={programTypesforUniversity}
              sx={styeleTextDropdwon}
            />

            {isClassification?.discipline?.isClarificationRequired && (
              <>
                <Typography
                  component="div"
                  color="error"
                  variant="body2"
                  sx={{ wordBreak: "break-word" }}
                >
                  {isClassification?.discipline?.clarificationMessage}
                </Typography>
                <FormControl component="fieldset" fullWidth>
                  <TextField
                    sx={textAreaStyle}
                    label="clarification message"
                    name="specificTypeClarificationResponse"
                    multiline
                    rows={2} // You can adjust this number based on the desired height
                    onChange={(e) => {
                      formik.setFieldValue(
                        "specificTypeClarificationResponse",
                        e.target.value
                      );
                    }}
                  />
                </FormControl>
              </>
            )}
          </Grid>
          {/* 12-15 Student counts */}

          <Grid size={12}>
            <Typography variant="h6" gutterBottom>
              2.15 Number of students on roll by gender {requireSpan()}
            </Typography>

            <Box display="flex" gap={2} flexWrap="wrap">
              {[
                {
                  label: "Male",
                  name: "maleStudents",
                  placeholder: "Enter the male count",
                  label1: "male",
                  calrificationName: "maleStudentsClarificationResponse",
                },
                {
                  label: "Female",
                  name: "femaleStudents",
                  placeholder: "Enter the Female count",
                  label1: "female",
                  calrificationName: "femaleStudentsClarificationResponse",
                },
                {
                  label: "Transgender",
                  name: "transgenderStudents",
                  placeholder: "Enter the Transgender count",
                  label1: "transgender",
                  calrificationName: "transgenderStudentsClarificationResponse",
                },
                {
                  label: "Total",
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
                }) => (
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
                        if (e.key === "-" || e.key === "e" || e.key === "+") {
                          e.preventDefault(); // block "-", "e", "+"
                        }
                      }}
                      // inputProps={{ min: 0 }}
                      onBlur={handleBlur}
                      error={touched[name] && Boolean(errors[name])}
                      helperText={touched[name] && errors[name]}
                      sx={textField}
                      disabled={
                        !isStudentEnrollment[label1]?.isClarificationRequired
                      }
                    />

                    {isStudentEnrollment[label1]?.isClarificationRequired && (
                      <>
                        <Typography
                          component="div"
                          color="error"
                          variant="body2"
                          sx={{ wordBreak: "break-word" }}
                        >
                          {isStudentEnrollment[label1]?.clarificationMessage}
                        </Typography>
                        <FormControl component="fieldset" fullWidth>
                          <TextField
                            sx={textAreaStyle}
                            label="clarification message"
                            name={calrificationName}
                            multiline
                            rows={2} // You can adjust this number based on the desired height
                            value={values[calrificationName]}
                            onChange={(e) => {
                              formik.setFieldValue(
                                calrificationName,
                                e.target.value
                              );
                            }}
                          />
                        </FormControl>
                      </>
                    )}
                  </Grid>
                )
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
                2.16 Are you previously accredited or not ? &nbsp;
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
                  label="Yes"
                />
                <FormControlLabel
                  value="no"
                  control={<Radio sx={{ color: "grey" }} />}
                  label="No"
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
                            !isPreviousAccreditation[index]?.cycle
                              ?.isClarificationRequired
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

                        {isPreviousAccreditation[index]?.cycle
                          ?.isClarificationRequired && (
                          <>
                            <Typography
                              component="div"
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                isPreviousAccreditation[index]?.cycle
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`previouslyAccreditedYes[${index}].cycleClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `previouslyAccreditedYes[${index}].cycleClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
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
                            !isPreviousAccreditation[index]?.grade
                              ?.isClarificationRequired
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

                        {isPreviousAccreditation[index]?.grade
                          ?.isClarificationRequired && (
                          <>
                            <Typography
                              component="div"
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                isPreviousAccreditation[index]?.grade
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`previouslyAccreditedYes[${index}].gradeClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `previouslyAccreditedYes[${index}].gradeClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <TextField
                          disabled={
                            !isPreviousAccreditation[index]?.cgpa
                              ?.isClarificationRequired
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
                            formik.errors.previouslyAccreditedYes?.[index]?.cgpa
                          }
                          sx={textField}
                        />

                        {isPreviousAccreditation[index]?.cgpa
                          ?.isClarificationRequired && (
                          <>
                            <Typography
                              component="div"
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                isPreviousAccreditation[index]?.cgpa
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`previouslyAccreditedYes[${index}].cgpaClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `previouslyAccreditedYes[${index}].cgpaClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 3 }} mt={2}>
                        <DatePicker
                          disabled={
                            !isPreviousAccreditation[index]?.declarationDate
                              ?.isClarificationRequired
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
                                formik.touched.previouslyAccreditedYes?.[index]
                                  ?.declarationDate &&
                                formik.errors.previouslyAccreditedYes?.[index]
                                  ?.declarationDate
                                  ? formik.errors.previouslyAccreditedYes[index]
                                      .declarationDate
                                  : " ",
                              error: Boolean(
                                formik.touched.previouslyAccreditedYes?.[index]
                                  ?.declarationDate &&
                                  formik.errors.previouslyAccreditedYes?.[index]
                                    ?.declarationDate
                              ),
                              onblur: handleBlur,
                              size: "small",
                              style: textField,
                            },
                          }}
                          minDate={minYear}
                          maxDate={maxDate}
                        />

                        {isPreviousAccreditation[index]?.declarationDate
                          ?.isClarificationRequired && (
                          <>
                            <Typography
                              component="div"
                              color="error"
                              variant="body2"
                              sx={{ wordBreak: "break-word" }}
                            >
                              {
                                isPreviousAccreditation[index]?.declarationDate
                                  ?.clarificationMessage
                              }
                            </Typography>
                            <FormControl component="fieldset" fullWidth>
                              <TextField
                                sx={textAreaStyle}
                                label="clarification message"
                                name={`previouslyAccreditedYes[${index}].declarationDateClarificationResponse`}
                                multiline
                                rows={2} // You can adjust this number based on the desired height
                                onChange={(e) => {
                                  formik.setFieldValue(
                                    `previouslyAccreditedYes[${index}].declarationDateClarificationResponse`,
                                    e.target.value
                                  );
                                }}
                              />
                            </FormControl>
                          </>
                        )}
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
                onClick={() => {
                  saveBasicEligibilityData();
                }}
              >
                Update
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
