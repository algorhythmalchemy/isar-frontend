import LayoutRegistration from "@/components/MainLayout/LayoutRegistration";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useEffect, useRef, useState } from "react";
import BasicEligibility from "./BasicEligibility";
import { useFormik } from "formik";
import initialValues from "./initialValues";
import validationSchemas, { fallbackSchema } from "./validationSchemas";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "@/context/AuthContext";
import {
  fetchAllStates,
  fetchDistrictByStateId,
  getAcdamicDegree,
  getinstitutedetails,
  getsraRecognizationFirstDropdown,
  getUniversityByStateId,
  submitCollegeStep1,
  submitCollegeStep4,
  submitUniversityStep2,
  submitUniversityStep3,
  UpdateNewFile,
  UploadFile,
} from "@/lib/axiosApiServices";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import GeneralInformation from "./GeneralInformation";
import AcademicInformation from "./AcademicInformation";
import DeclarationPayment from "./DeclarationPayment";
import { useTheme } from "@mui/material/styles";
import Container from "@mui/material/Container";
import { buttonStyle } from "../TextFieldStyle";
import StepperHeader from "../StepperHeader";
import dayjs from "dayjs";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";
import UniversityPreview from "./UniversityPreview";
import PaymentForIRBA from "../PaymentForIRBA";
import {
  handleAcademicInfoUni,
  handleGeneralInfoUni,
  setBasicDetailsUni,
  setBasicEligibility,
} from "../formikHelpers";
import { setInstituteDetails } from "@/store/instituteSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";

// Stepper Steps
const steps = [
  "Basic Eligibility",
  "General Information",
  "Academic Information",
  "Declaration & Payment",
];

export default function RegistrationsUniversity() {
  const { authenticated, userInfo } = useAuth();
  const theme = useTheme();
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const [activeStep, setActiveStep] = useState(0);
  const instituteDetails = useSelector(
    (state) => state.institute.instituteDetails
  );
  const [sateOp, setSateOp] = useState([]);
  const [districtOp, setDistrictOp] = useState([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [sraFirstOption, setSraFirstOption] = useState([]);
  const [previewData, setPreviewData] = useState(null);

  const formik = useFormik({
    initialValues: initialValues,
    // REMOVE OR SET TO FALSE
    validateOnBlur: false, // <-- Change this
    validateOnChange: false, // <-- Change this
    validationSchema: validationSchemas[activeStep] || fallbackSchema,
    validateOnMount: false,
    onSubmit: async (values) => {
      // Manually trigger validation for the current step
      const errors = await formik.validateForm();

      if (Object.keys(errors).length === 0) {
        // If no errors, proceed with your existing handleNext logic
        if (activeStep === steps.length - 1) {
          // Corrected: last step is steps.length - 1
          // This is the final step, handle final submission
          handleNext();
        } else {
          handleNext();
        }
      } else {
        // If there are errors, mark all fields as touched to display errors
        // You can optimize this to only touch fields relevant to the current step's schema
        const currentStepSchema =
          validationSchemas[activeStep] || fallbackSchema;
        const fieldsToTouch = Object.keys(currentStepSchema.fields); // Get fields from current schema

        const newTouched = fieldsToTouch.reduce(
          (acc, fieldName) => {
            acc[fieldName] = true;
            return acc;
          },
          { ...formik.touched }
        ); // Spread existing touched for persistence

        formik.setTouched(newTouched);
      }
    },
  });

  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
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

  const getSRAOptions = () => {
    getsraRecognizationFirstDropdown()
      .then((res) => {
        if (res && res?.data?.length > 0) {
          const newSrsData = res?.data?.map((ele, idx) => {
            return {
              label: ele?.sraName,
              value: ele?.sraId,
            };
          });
          setSraFirstOption(newSrsData);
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

  const getinstitutedData = async () => {
    try {
      const response = await getinstitutedetails(userInfo.username);
      if (!response) return;
      setPreviewData(response);
      dispatch(setInstituteDetails(response));

      const completedSteps = response?.completedSteps ?? 0;

      if (completedSteps <= 4) {
        if (completedSteps >= 1) getSRAOptions();
        setActiveStep(
          completedSteps === 4 ? completedSteps - 1 : completedSteps
        );
      }

      setBasicDetailsUni(formik, response?.basicDetails);
      if (response?.basicEligibility)
        setBasicEligibility(formik, response.basicEligibility);

      if (response?.generalInformation)
        await handleGeneralInfoUni(
          formik,
          response.generalInformation,
          getDistrictOptions
        );

      if (response?.academicInformation)
        await handleAcademicInfoUni(
          formik,
          response.academicInformation,
          getUniversityOptions,
          getAcdamicDegree,
          getsraRecognizationFirstDropdown
        );

      if (response?.declarationAndPayment) {
        formik.setFieldValue(
          "affidavitUgcOthrFileId",
          response.declarationAndPayment.affidavitDocument?.fileId || ""
        );
        formik.setFieldValue(
          "gstNumber",
          response.declarationAndPayment.gstNumber || ""
        );
      }
    } catch (error) {
      console.error("Error loading institute data:", error);
    }
  };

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

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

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

  const saveBasicEligibilityData = async (payload) => {
    const id = "a4e307ab-dc0e-4215-855a-f557e0f00f69";
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep1 = await submitCollegeStep1(
        instituteDetails?.id,
        payload
      );
      if (saveDataStep1) {
        notify({ message: saveDataStep1?.message, variant: "success" });
        formik.setFieldValue(`step0`, saveDataStep1);
        setActiveStep((prev) => prev + 1); // move to next step
      }
    } catch (err) {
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
    }
  };

  const saveGeneralInformationForUniversityData = async (payload) => {
    const id = "a4e307ab-dc0e-4215-855a-f557e0f00f69";
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep2 = await submitUniversityStep2(
        instituteDetails?.id,
        payload
      );
      if (saveDataStep2) {
        notify({ message: saveDataStep2?.message, variant: "success" });
        formik.setFieldValue(`step1`, saveDataStep2);
        setActiveStep((prev) => prev + 1); // move to next step
      }
    } catch (err) {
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
    }
  };

  const saveAcademicInformationForUniversityData = async (payload) => {
    const id = "a4e307ab-dc0e-4215-855a-f557e0f00f69";
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep3 = await submitUniversityStep3(
        instituteDetails?.id,
        payload
      );
      if (saveDataStep3) {
        notify({ message: saveDataStep3?.message, variant: "success" });
        formik.setFieldValue(`step2`, saveDataStep3);
        setActiveStep((prev) => prev + 1); // move to next step
      }
    } catch (err) {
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
    }
  };

  const saveDeclationPaymentData = async (payload) => {
    const id = "a4e307ab-dc0e-4215-855a-f557e0f00f69";
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep4 = await submitCollegeStep4(
        instituteDetails?.id,
        payload
      );
      if (saveDataStep4) {
        notify({ message: saveDataStep4?.message, variant: "success" });
        formik.setFieldValue(`step3`, saveDataStep4);
      }
    } catch (err) {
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
    }
  };

  const handleNext = () => {
    switch (activeStep) {
      case 0:
        if (formik?.isValid) {
          const basicEligibility = {
            establishmentInfo: {
              establishmentDocument: {
                fileId: formik.values.doeotuFileId,
                purpose: "establishmentDocument",
              },

              establishmentDate: formik.values.doeotuDate
                ? dayjs(formik.values.doeotuDate).format("MM-YYYY")
                : "",
            },
            graduationRecord: {
              isRecordsAvailable: formik.values.bostugrad === "yes",
              latestGraduationYear:
                formik.values.bostugrad === "yes" && formik.values.startYear1
                  ? formik.values.startYear1
                  : "",
              secondLatestGraduationYear:
                formik.values.bostugrad === "yes" && formik.values.startYear2
                  ? formik.values.startYear2
                  : "",
            },
          };
          saveBasicEligibilityData(basicEligibility);
        }
        break;
      case 1:
        if (formik?.isValid) {
          const generalInformationForUniversity = {
            institutionDetails: {
              name: formik.values.universityName || "",
              aisheCertificateDocument: {
                fileId: formik.values.aisheCertificateFileId || "",
                purpose: "aisheCertificateDocument",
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
            classification: {
              natureByAct: formik.values?.natureOfUniversityAct || "",
              specialStatus: formik.values?.specialStatus || "",
              natureByManagement: formik.values?.natureByManagement || "",
              genderClassification: formik.values?.genderSpecific || "",
              type: formik.values?.typeOfUniversity || "",
              discipline: formik.values?.specificType || "",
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

            studentEnrollment: {
              male: formik.values?.maleStudents || "",
              female: formik.values?.femaleStudents || "",
              transgender:
                formik.values?.transgenderStudents === 0
                  ? ""
                  : formik.values?.transgenderStudents,
              total: formik.values?.totalStudents || "",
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

          saveGeneralInformationForUniversityData(
            generalInformationForUniversity
          );
        }
        break;
      case 2:
        if (formik?.isValid) {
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

            ugcRecognitionDetails: {
              section2f: {
                recognitionStatus: getStatusLabel(formik.values.section2f),

                ...(formik.values.section2f === "yes" && {
                  recognitionDocument: {
                    fileId: formik.values.section2fFileId,
                    purpose: "section2f-recognitionDocument",
                  },
                  dateOfRecognition: formik.values.section2fDate
                    ? dayjs(formik.values.section2fDate).format("DD-MM-YYYY")
                    : "",
                }),
              },
              section12b: {
                recognitionStatus: getStatusLabel(formik.values.section12B),
                ...(formik.values.section12B === "yes" && {
                  recognitionDocument: {
                    fileId: formik.values.section12BFileId,
                    purpose: "section12b-recognitionDocument",
                  },
                  dateOfRecognition: formik.values.section12BDate
                    ? dayjs(formik.values.section12BDate).format("DD-MM-YYYY")
                    : "",
                }),
              },
              section3: {
                recognitionStatus: getStatusLabel(formik.values.section3),
                ...(formik.values.section3 === "yes" && {
                  recognitionDocument: {
                    fileId: formik.values.section3FileId,
                    purpose: "section3-recognitionDocument",
                  },
                  dateOfRecognition: formik.values.section3Date
                    ? dayjs(formik.values.section3Date).format("DD-MM-YYYY")
                    : "",
                }),
              },
            },
            parentMinistryJurisdiction: {
              isUnderJurisdiction: formik.values.isUniversityministry === "yes",
              ...(formik.values.isUniversityministry === "yes" && {
                jurisdictionType:
                  formik.values.isUniversitystatecentral || "State",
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
                      (prog) => prog.level && prog.numberOfProgrammes
                    )
                    ? formik.values.programmes.map((prog) => ({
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
                {}
              ),
            },
          };
          saveAcademicInformationForUniversityData(
            academicInformationForUniversity
          );
        }
        break;
      case 3:
        if (formik?.isValid) {
          const declarationAndPayment = {
            affidavitDocument: {
              fileId: formik.values.affidavitUgcOthrFileId,
              purpose: "affidavitDocument",
            },
            gstNumber: formik.values.gstNumber || "",
          };
          saveDeclationPaymentData(declarationAndPayment);
        }
        break;
      default:
        setActiveStep((prev) => prev + 1);
        break;
    }
  };
  const handleRadioChange = (event, fieldName, sectionName, dateKey) => {
    const value = event.target.value;
    formik.setFieldValue(sectionName, value);

    if (value !== "yes") {
      console.log("`${sectionName}FileId`", `${sectionName}FileId`);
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
  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <BasicEligibility
            formik={formik}
            handleFileSelect={handleFileSelect}
            handleUploadSuccess={handleUploadSuccess}
            handleUpload={handleUpload}
            requireSpan={requireSpan}
            handleFileClear={handleFileClear}
          />
        );
      case 1:
        return (
          <GeneralInformation
            formik={formik}
            handleFileSelect={handleFileSelect}
            handleUploadSuccess={handleUploadSuccess}
            handleUpload={handleUpload}
            sateOp={sateOp}
            requireSpan={requireSpan}
            handleFileClear={handleFileClear}
            getDistrictOptions={getDistrictOptions}
            districtOp={districtOp}
            handleRadioChange={handleRadioChange}
          />
        );
      case 2:
        return (
          <AcademicInformation
            formik={formik}
            handleFileSelect={handleFileSelect}
            handleUploadSuccess={handleUploadSuccess}
            handleUpload={handleUpload}
            requireSpan={requireSpan}
            handleFileClear={handleFileClear}
            sateOp={sateOp}
            handleRadioChange={handleRadioChange}
          />
        );

      case 3:
        return (
          <DeclarationPayment
            formik={formik}
            handleFileSelect={handleFileSelect}
            handleUploadSuccess={handleUploadSuccess}
            handleUpload={handleUpload}
            handleFileClear={handleFileClear}
            requireSpan={requireSpan}
          />
        );

      default:
        return <Typography>Unknown step</Typography>;
    }
  };

  useEffect(() => {
    if (authenticated) {
      getinstitutedData();
    }
    getSateOptions();
  }, [authenticated]);
  const hasFetchedInstituteData = useRef(false);

  useEffect(() => {
    if (
      activeStep === 3 &&
      formik.values?.step3 !== null &&
      !hasFetchedInstituteData.current
    ) {
      getinstitutedData();
      hasFetchedInstituteData.current = true;
    }
  }, [activeStep, formik.values?.step3]);

  const handleOpenPreview = async () => {
    try {
      setIsPreviewOpen(true);
      await getinstitutedData(); // Always fetch fresh data
    } catch (err) {
      console.error("Error while opening preview:", err);
    }
  };
  const isPaymentDisabled = activeStep !== 3 || formik.values?.step3 === null;

  const handleClosePreview = () => setIsPreviewOpen(false);
  const handleEditStep = (stepIndex) => {
    setActiveStep(stepIndex);
    handleClosePreview();
  };

  useEffect(() => {
    if (authenticated && activeStep === 3 && formik.values?.step3 !== null) {
      console.log("activeStep", activeStep);
      getinstitutedData();
    }
  }, [authenticated]);
  return (
    <LayoutRegistration title="Institutional Registration for Basic Accreditation (IRBA) UNIVERSITIES">
      <Box>
        <Box>
          <Grid container spacing={2}>
            <Grid size={12}>
              <StepperHeader steps={steps} activeStep={activeStep} />
            </Grid>
          </Grid>
        </Box>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2}>
            <Grid size={12}>{getStepContent(activeStep)}</Grid>
            <Grid size={12}>
              <Box
                mx={2}
                display={"flex"}
                justifyContent={"flex-end"}
                alignItems={"center"}
              >
                <Button
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  variant="outlined"
                  color="primary"
                  sx={{ ...buttonStyle, mx: 2 }}
                >
                  Back
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  color={
                    formik.values[`step${activeStep}`] !== null
                      ? "warning"
                      : "primary"
                  }
                  // disabled={!formik?.isValid}
                  disabled={
                    formik.values?.bostugrad === "no" && activeStep === 0
                  }
                  sx={{ ...buttonStyle, mx: 2 }}
                >
                  {formik.values[`step${activeStep}`] === null
                    ? "Save & Next"
                    : "Update"}
                </Button>
                {/*  
              // use this for the only next button
              {formik.values[`step${activeStep}`] !== null && activeStep < steps.length - 1 && (
                <Button
                  variant="contained"
                  color="primary"
                  disabled={formik.values[`step${activeStep}`] !== null ? false : true}
                  onClick={() => {
                    setActiveStep((prev) => prev + 1);
                  }}
                >
                  {activeStep === steps.length - 1 ? 'Submit' : 'Next'}
                </Button>
              )} */}
              </Box>
            </Grid>
          </Grid>
        </form>
        {activeStep === 3 && formik.values?.step3 !== null && (
          <Container sx={{ my: 2 }}>
            <Grid container spacing={2}>
              <Grid size={12}>
                <Typography variant="h6">
                  The details provided may be saved before submission. Click
                  Preview button to review all the information you’ve entered
                  before final submission.{requireSpan()}
                </Typography>
              </Grid>
              <Grid size={12}>
                <Box
                  mx={2}
                  display={"flex"}
                  justifyContent={"flex-end"}
                  alignItems={"center"}
                >
                  <Button
                    // disabled={activeStep === 0}
                    disabled={!formik.dirty}
                    onClick={handleOpenPreview}
                    variant="outlined"
                    color="primary"
                    sx={{ ...buttonStyle, mx: 2 }}
                  >
                    Preview Form
                  </Button>
                  <PaymentForIRBA disabledForThePayment={isPaymentDisabled} />
                </Box>
              </Grid>
            </Grid>
          </Container>
        )}
      </Box>
      <UniversityPreview
        open={isPreviewOpen}
        onClose={handleClosePreview}
        values={formik.values}
        steps={steps}
        onEdit={handleEditStep}
        previewData={previewData}
        setPreviewData={setPreviewData}
      />
    </LayoutRegistration>
  );
}
