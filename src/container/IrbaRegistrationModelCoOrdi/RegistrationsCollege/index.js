import LayoutRegistration from "@/components/MainLayout/LayoutRegistration";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import initialValues from "./initialValues";
import validationSchemas, { fallbackSchema } from "./validationSchemas";
import { useDispatch, useSelector } from "react-redux";
import { setInstituteDetails } from "@/store/instituteSlice";
import { useAuth } from "@/context/AuthContext";
import {
  fetchAllStates,
  getinstitutedetails,
  submitCollegeStep1,
  submitCollegeStep2,
  submitCollegeStep3,
  submitCollegeStep4,
  UpdateNewFile,
  UploadFile,
} from "@/lib/axiosApiServices";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
// Froms for the Steps
import BasicEligibilityCollege from "./BasicEligibilityCollege";
import GeneralInformationCollege from "./GeneralInformationCollege";
import AcademicInformationCollege from "./AcademicInformationCollege";
import DeclarationPaymentCollege from "./DeclarationPaymentCollege";

import { useTheme } from "@mui/material/styles";
import Container from "@mui/material/Container";
import PaymentForIRBA from "./PaymentForIRBA";
import { buttonStyle } from "../TextFieldStyle";
import StepperHeader from "./StepperHeader";
import dayjs from "dayjs";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";
import CollegePreview from "./CollegePreview";
import { useSnackbarContext } from "@/context/SnackBarContext";

// Stepper Steps
const steps = [
  "Basic Eligibility",
  "General Details",
  "Academic Details",
  "Declaration & Payment",
];

export default function RegistrationsCollege() {
  const { authenticated, userInfo } = useAuth();
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const dispatch = useDispatch();
  const instituteDetails = useSelector(
    (state) => state.institute.instituteDetails
  );
  const [sateOp, setSateOp] = useState([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { showSnackbar } = useSnackbarContext();
  const formik = useFormik({
    initialValues: initialValues,
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: validationSchemas[activeStep] || fallbackSchema,
    onSubmit: (values) => {
      console.log(
        `formik onSubmit Respose For the ${steps[activeStep]}`,
        values
      );
      if (activeStep === steps.length) {
      } else {
        handleNext();
      }
    },
  });

  const requireSpan = () => {
    return <span style={{ color: `${theme.palette?.error.main}` }}>*</span>;
  };

  const getinstitutedData = async () => {
    try {
      const response = await getinstitutedetails(userInfo.username);
      if (response) {
        dispatch(setInstituteDetails(response));
        if (response?.completedSteps === 0 || response?.completedSteps < 4) {
          setActiveStep(response?.completedSteps);
        }
        formik.setFieldValue("aisheId", response?.basicDetails?.mhrdAisheId);
        formik.setFieldValue(
          "instiRegisteredMobile",
          response?.basicDetails?.mobileNo
        );
        formik.setFieldValue(
          "instiRegisteredEmail",
          response?.basicDetails?.institutionEmailId
        );
        formik.setFieldValue(
          "collegeName",
          response?.basicDetails?.nameOfInstitute
        );
      }
    } catch (error) {
      console.error(error);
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
      console.log("mediaid", response?.data?.mediaId);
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
    const id = "9ab35e04-41e2-4fee-83c0-a6fb2f3e26a9";
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep1 = await submitCollegeStep1(
        instituteDetails?.id,
        payload
      );
      console.log("saveDataStep1", saveDataStep1);
    } catch (err) {
      console.error("Error saving step 1 data:", err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };
  const saveGeneralInformationData = async (payload) => {
    const id = "9ab35e04-41e2-4fee-83c0-a6fb2f3e26a9";
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep2 = await submitCollegeStep2(
        instituteDetails?.id,
        payload
      );
      console.log("saveDataStep2", saveDataStep2);
    } catch (err) {
      console.error("Error saving step 1 data:", err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };

  const saveAcademicInformationData = async (payload) => {
    const id = "9ab35e04-41e2-4fee-83c0-a6fb2f3e26a9";
    console.log("instituteDetails?.id", instituteDetails?.id);
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep2 = await submitCollegeStep3(
        instituteDetails?.id,
        payload
      );
      console.log("saveDataStep2", saveDataStep2);
    } catch (err) {
      console.error("Error saving step 1 data:", err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };

  const saveDeclationPaymentData = async (payload) => {
    const id = "9ab35e04-41e2-4fee-83c0-a6fb2f3e26a9";
    try {
      if (!instituteDetails?.id) {
        throw new Error("Institute ID is required");
      }
      const saveDataStep1 = await submitCollegeStep4(
        instituteDetails?.id,
        payload
      );
      console.log("saveDataStep1", saveDataStep1);
    } catch (err) {
      console.error("Error saving step 1 data:", err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };
  const handleNext = () => {
    console.log("acdamic details", activeStep);
    switch (activeStep) {
      case 0:
        if (formik.isValid) {
          const basicEligibility = {
            establishmentInfo: {
              establishmentDocument: {
                token: formik.values?.doeotuFileId || "",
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
                  ? dayjs(formik.values.startYear1).format("YYYY")
                  : "",
              secondLatestGraduationYear:
                formik.values.bostugrad === "yes" && formik.values.startYear2
                  ? dayjs(formik.values.startYear2).format("YYYY")
                  : "",
            },
          };
          saveBasicEligibilityData(basicEligibility);
          console.log(
            "Payload for Step 0 (basicEligibility):",
            basicEligibility
          );
          // addBasicInformation({ basicEligibility }); // send to backend
          setActiveStep((prev) => prev + 1); // move to next step
        }
        break;
      case 1:
        if (formik.isValid) {
          const generalInformationForCollege = {
            institutionDetails: {
              name: formik.values.collegeName || "",
              aisheCertificateDocument: {
                token: formik.values?.aisheCertificateFileId || "",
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
              minorityCertificateDocument: {
                token: formik.values?.minorityStatusFileId,
                purpose: "minorityCertificateDocument" || "",
              },
            },
            classification: {
              genderClassification: formik.values?.genderSpecific || "",
              natureByManagement: {
                ownership: formik.values?.natureByManagement || "",
                privateCategory: formik.values?.natureOfFunding || "",
              },
            },

            studentEnrollment: {
              male: formik.values?.maleStudents || "",
              female: formik.values?.femaleStudents || "",
              transgender: formik.values?.transgenderStudents || "",
              total: formik.values?.totalStudents || "",
            },
            previousAccreditation: {
              isAccreditedBefore: formik.values?.previouslyAccredited === "yes",
              accreditationRecords:
                formik.values?.previouslyAccredited === "yes"
                  ? formik.values?.previouslyAccreditedYes.map((item) => ({
                      cycle: item.cycle || "",
                      grade: item.grade || "",
                      cgpa: item.cgpa || "",
                      declarationDate: item.declarationDate || "",
                    }))
                  : [],
            },
          };

          console.log(
            "Payload for Step 1 (generalInformation):",
            generalInformationForCollege
          );
          saveGeneralInformationData(generalInformationForCollege);
          setActiveStep((prev) => prev + 1); // proceed to next step
        }
        break;
      case 2:
        if (formik.isValid) {
          const academicInformationForCollege = {
            sraCompliance: {
              isOffersRecognizedPrograms: formik.values.isSRA === "yes",
              recognizedPrograms:
                formik.values.isSRA === "yes"
                  ? formik.values.sraRecognitions.map((item) => ({
                      selectedSra: item.sraRecognition,
                      recognitionDocument: {
                        token: item.isSRAFileId || "", // uploaded file token
                        purpose: "recognizedProgram-recognitionDocument",
                      },
                    }))
                  : [],
            },
            collegeAffiliationDetails: {
              collegeType: formik.values.typeOfCollege,
              universityAffiliationDocumentId:
                formik.values?.typeOfCollegeFileId || "",
              //  universityAffiliationDocument: {
              //   token: formik.values?.typeOfCollegeFileId || '',
              //   purpose:"universityAffiliationDocument"
              // },
              collegeDiscipline: formik.values.specTypeOfCollege,
            },
            // recognizedProgramsInfo: {
            //   offersRecognizedPrograms: formik.values.isSRA === 'yes',
            //   recognizedProgram:
            //     formik.values.isSRA === 'yes'
            //       ? {
            //           sraType: formik.values.sraRecognition || '',
            //           recognitionDocumentId: formik.values.isSRAFile || '',
            //         }
            //       : null,
            // },
            affiliatingUniversities: formik.values.affiliations.map((item) => ({
              state: item.state,
              universityName: item.university,
              affiliationLetterDocumentId:
                formik.values?.affiliationsFileId || "",
              // affiliationLetterDocument:
              // {
              //   token: formik.values?.affiliationsFileId || '',
              //   purpose:"affiliationLetterDocument"
              // },
            })),
            ugcRecognitionDetails: {
              section2F: {
                isRecognized: getStatusLabel(formik.values.section2f),
                recognitionDocument: formik.values.section2fFile || "",
                dateOfRecognition: formik.values.section2fDate || "",
              },
              section12B: {
                recognitionStatus: getStatusLabel(formik.values.section12B),
                recognitionDocument: formik.values.section12BFile || "",
                dateOfRecognition: formik.values.section12BDate || "",
              },
            },
            academicProgramDetails: {
              totalProgramsByLevel: formik.values.programmes.map((prog) => ({
                level: prog.level,
                numberOfPrograms: prog.numberOfProgrammes,
              })),
              programDisciplinesByLevel: formik.values.programmes.reduce(
                (acc, prog) => {
                  if (prog.level) {
                    acc[prog.level] = prog.disciplines.map((disc) => ({
                      degreeName: disc.degree || "",
                      specializationName: disc.specialization || "",
                      departmentName: disc.department || "",
                      universityAffiliated: disc.universityAffiliated || "",
                      sraRecognitionStatus: disc.SRARecognition || "",
                      affiliationStatus: disc.StatusOfAffilation || "",
                    }));
                  }
                  return acc;
                },
                {}
              ),
            },
          };

          console.log("Payload for Step 2:", academicInformationForCollege);
          saveAcademicInformationData(academicInformationForCollege);
          // addAcademicInformation({ academicInformation });
          setActiveStep((prev) => prev + 1);
        }
        break;
      case 3:
        if (formik.isValid) {
          const declarationAndPayment = {
            declarationAndPayment: {
              affidavitDocument: {
                token: formik.values.affidavitUgcOthrFileId,
                purpose: "affidavitDocument",
              },
              gstNumber: formik.values.gstNumber || "",
              isPaymentCompleted: true,
            },
            stepsCompleted: 4,
            databaseVersion: "3.0.0",

            // addFeatures(declarationAndPayment);
          };
          console.log("✅ Final Submission Payload:", declarationAndPayment);
          saveDeclationPaymentData(declarationAndPayment);
        }
        break;
      default:
        setActiveStep((prev) => prev + 1);
        break;
    }
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <BasicEligibilityCollege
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
          <GeneralInformationCollege
            formik={formik}
            handleFileSelect={handleFileSelect}
            handleUploadSuccess={handleUploadSuccess}
            handleUpload={handleUpload}
            sateOp={sateOp}
            requireSpan={requireSpan}
          />
        );
      case 2:
        return (
          <AcademicInformationCollege
            formik={formik}
            handleFileSelect={handleFileSelect}
            handleUploadSuccess={handleUploadSuccess}
            handleUpload={handleUpload}
            requireSpan={requireSpan}
            sateOp={sateOp}
          />
        );

      case 3:
        return (
          <DeclarationPaymentCollege
            formik={formik}
            handleFileSelect={handleFileSelect}
            handleUploadSuccess={handleUploadSuccess}
            handleUpload={handleUpload}
            requireSpan={requireSpan}
          />
        );

      default:
        return <Typography>Unknown step</Typography>;
    }
  };

  const getSateOptions = () => {
    fetchAllStates()
      .then((res) => {
        console.log("res", res);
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
        console.log(":Errror fetchAllStates", err);
      })
      .finally(() => {});
  };

  useEffect(() => {
    if (authenticated) {
      getinstitutedData();
    }
    getSateOptions();
  }, [authenticated]);

  const handleOpenPreview = () => setIsPreviewOpen(true);
  const handleClosePreview = () => setIsPreviewOpen(false);
  const handleEditStep = (stepIndex) => {
    setActiveStep(stepIndex);
    handleClosePreview();
  };

  return (
    <LayoutRegistration title="Institutional Registration for Basic Accreditation (IRBA) COLLEGES">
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
                  onClick={() => alert("Hrllllooooo")}
                  variant="contained"
                  color={
                    formik.values[`step${activeStep}`] !== null &&
                    activeStep === steps.length
                      ? "warning"
                      : "primary"
                  }
                  // disabled={!formik.isValid}
                  sx={{ ...buttonStyle, mx: 2 }}
                >
                  {activeStep === steps.length - 1 ? "Save" : "Save & Next"}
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
        {activeStep === 3 && (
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
                  <PaymentForIRBA />
                </Box>
              </Grid>
            </Grid>
          </Container>
        )}
        {/* {JSON.stringify(formik.errors)} */}
      </Box>
      <CollegePreview
        open={isPreviewOpen}
        onClose={handleClosePreview}
        values={formik.values}
        steps={steps}
        onEdit={handleEditStep}
      />
    </LayoutRegistration>
  );
}
