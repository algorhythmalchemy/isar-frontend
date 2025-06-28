import LayoutRegistration from '@/components/MainLayout/LayoutRegistration';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import React, { useEffect, useState } from 'react';
import BasicEligibility from './BasicEligibility';
import { useFormik } from 'formik';
import initialValues from './initialValues';
import validationSchemas, { fallbackSchema } from './validationSchemas';
import { useDispatch, useSelector } from 'react-redux';
import { setInstituteDetails } from '@/store/instituteSlice';
import { useAuth } from '@/context/AuthContext';
import {
  fetchAllStates,
  fetchDistrictByStateId,
  getinstitutedetails,
  submitCollegeStep1,
  submitCollegeStep4,
  submitUniversityStep2,
  submitUniversityStep3,
  UpdateNewFile,
  UploadFile,
} from '@/lib/axiosApiServices';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import GeneralInformation from './GeneralInformation';
import AcademicInformation from './AcademicInformation';
import DeclarationPayment from './DeclarationPayment';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import PaymentForIRBA from './PaymentForIRBA';
import { buttonStyle } from '../TextFieldStyle';
import StepperHeader from './StepperHeader';
import dayjs from 'dayjs';
import { MEDIA_VIEW_URL } from '@/lib/apiConstant';
import UniversityPreview from './UniversityPreview';

// Stepper Steps
const steps = [
  'Basic Eligibility',
  'General Information',
  'Academic Information',
  'Declaration & Payment',
];

export default function RegistrationsUniversity() {
  const { authenticated, userInfo } = useAuth();
  const theme = useTheme();
  const dispatch = useDispatch();
  const [activeStep, setActiveStep] = useState(0);
  const instituteDetails = useSelector((state) => state.institute.instituteDetails);
  const [sateOp, setSateOp] = useState([]);
  const [districtOp, setDistrictOp] = useState([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  console.log('instituteDetails', instituteDetails);
  const formik = useFormik({
    initialValues: initialValues,
    validateOnBlur: true,
    validateOnChange: true,
    validationSchema: validationSchemas[activeStep] || fallbackSchema,

    onSubmit: (values) => {
      console.log(`formik onSubmit Respose For the ${steps[activeStep]}`, formik.values);
      if (activeStep === steps.length) {
      } else {
        handleNext();
      }
    },
  });

  const requireSpan = () => {
    return <span style={{ color: `${theme.palette.error.main}` }}>*</span>;
  };

  const getinstitutedData = () => {
    formik.setFieldValue('aisheId', instituteDetails?.basicDetails?.mhrdAisheId);
    formik.setFieldValue('instiRegisteredMobile', instituteDetails?.basicDetails?.mobileNo);
    formik.setFieldValue(
      'instiRegisteredEmail',
      instituteDetails?.basicDetails?.institutionEmailId,
    );
    formik.setFieldValue('universityName', instituteDetails?.basicDetails?.nameOfInstitute);
  };

  // file releted functions

  const handleFileSelect = (file, error, fieldName) => {
    if (error) {
      formik.setFieldError(fieldName, error);
      formik.setFieldValue(fieldName, null);
    } else if (file) {
      const isPdf = file.type === 'application/pdf' && file.name.toLowerCase().endsWith('.pdf');
      if (!isPdf) {
        formik.setFieldError(fieldName, 'Only PDF files are allowed');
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
      formik.setFieldValue(`${fieldName}FileUrl`, MEDIA_VIEW_URL + response?.data?.previewUrl);
    }
    return;
  };

  const handleUpload = async (file, fieldName) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('mediaPurpose', 'testing');
    const existingMediaId = formik.values?.[`${fieldName}FileId`];
    const UpdatedFormData = new FormData();
    if (existingMediaId) {
      UpdatedFormData.append('file', file);
      UpdatedFormData.append('mediaVersionId', existingMediaId);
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
          error: res?.message || 'Unexpected server error.',
        };
      }
    } catch (error) {
      console.error('Upload error:', error);
      return {
        success: false,
        error:
          error?.response?.status === 500
            ? 'Server error (500). Please try again later.'
            : error.message === 'Network Error'
              ? 'Network error. Check your internet connection.'
              : 'Something went wrong while uploading.',
      };
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const getStatusLabel = (status) => {
    if (!status) return '';
    switch (status.toLowerCase()) {
      case 'yes':
        return 'Yes';
      case 'no':
        return 'No';
      case 'notapplicable':
        return 'Not Applicable';
      default:
        return '';
    }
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
        console.log(':Errror fetchAllStates', err);
      })
      .finally(() => {});
  };
  const saveBasicEligibilityData = async (payload) => {
    const id = 'a4e307ab-dc0e-4215-855a-f557e0f00f69';
    try {
      if (!instituteDetails?.id) {
        throw new Error('Institute ID is required');
      }
      const saveDataStep1 = await submitCollegeStep1(instituteDetails?.id, payload);
      console.log('saveDataStep1', saveDataStep1);
    } catch (err) {
      console.error('Error saving step 1 data:', err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };

  const saveGeneralInformationForUniversityData = async (payload) => {
    const id = 'a4e307ab-dc0e-4215-855a-f557e0f00f69';
    try {
      if (!instituteDetails?.id) {
        throw new Error('Institute ID is required');
      }
      const saveDataStep1 = await submitUniversityStep2(instituteDetails?.id, payload);
      console.log('saveDataStep1', saveDataStep1);
    } catch (err) {
      console.error('Error saving step 1 data:', err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };

  const saveAcademicInformationForUniversityData = async (payload) => {
    const id = 'a4e307ab-dc0e-4215-855a-f557e0f00f69';
    try {
      if (!instituteDetails?.id) {
        throw new Error('Institute ID is required');
      }
      const saveDataStep1 = await submitUniversityStep3(instituteDetails?.id, payload);
      console.log('saveDataStep1', saveDataStep1);
    } catch (err) {
      console.error('Error saving step 1 data:', err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };

  const saveDeclationPaymentData = async (payload) => {
    const id = 'a4e307ab-dc0e-4215-855a-f557e0f00f69';
    try {
      if (!instituteDetails?.id) {
        throw new Error('Institute ID is required');
      }
      const saveDataStep1 = await submitCollegeStep4(instituteDetails?.id, payload);
      console.log('saveDataStep1', saveDataStep1);
    } catch (err) {
      console.error('Error saving step 1 data:', err.message || err);
      throw err; // Re-throw to allow calling code to handle the error
    }
  };

  const handleNext = () => {
    switch (activeStep) {
      case 0:
        if (formik.isValid) {
          const basicEligibility = {
            establishmentInfo: {
              establishmentDocument: {
                token: formik.values.doeotuFileId,
                purpose: 'establishmentDocument',
              },

              establishmentDate: formik.values.doeotuDate
                ? dayjs(formik.values.doeotuDate).format('MM-YYYY')
                : '',
            },
            graduationRecord: {
              isRecordsAvailable: formik.values.bostugrad === 'yes',
              latestGraduationYear:
                formik.values.bostugrad === 'yes' && formik.values.startYear1
                  ? dayjs(formik.values.startYear1).format('YYYY')
                  : '',
              secondLatestGraduationYear:
                formik.values.bostugrad === 'yes' && formik.values.startYear2
                  ? dayjs(formik.values.startYear2).format('YYYY')
                  : '',
            },
          };

          console.log('Payload for Step 0 (basicEligibility):', basicEligibility);
          saveBasicEligibilityData(basicEligibility);
          setActiveStep((prev) => prev + 1); // move to next step
        }
        break;
      case 1:
        if (formik.isValid) {
          const generalInformationForUniversity = {
            institutionDetails: {
              name: formik.values.universityName || '',
              aisheCertificateDocument: {
                token: formik.values.aisheCertificateFileId || '',
                purpose: 'aisheCertificateDocument',
              },
              addressLine1: formik.values.addressLine1 || '',
              addressLine2: formik.values.addressLine2 || '',
              townOrCity: formik.values.city || '',
              district: formik.values.district || '',
              state: formik.values.state || '',
              pincode: formik.values.pincode || '',
              locationType: formik.values.location || '',
              websiteUrl: formik.values.website || '',
            },
            communicationDetails: {
              headOfInstitution: formik.values?.instiHeadName || '',
              headDesignation: formik.values?.instiDesignation || '',
              alternateMobileNumber: formik.values?.instiAlternateMobile || '',
              alternateEmailId: formik.values?.instiAlternateEmail || '',
            },
            qualityAssuranceDetails: {
              iqacDirectorName: formik.values?.iqacName || '',
              directorDesignation: formik.values?.iqacDesignation || '',
              primaryMobileNumber: formik.values?.iqacMobile || '',
              alternateMobileNumber: formik.values?.iqacAlternateMobile || '',
              officialEmailId: formik.values?.iqacEmail || '',
              alternateEmailId: formik.values?.iqacAlternateEmail || '',
            },
            classification: {
              natureByAct: formik.values?.natureOfUniversityAct || '',
              specialStatus: formik.values?.specialStatus || '',
              natureByManagement: formik.values?.natureByManagement || '',
              genderClassification: formik.values?.genderSpecific || '',
              type: formik.values?.typeOfUniversity || '',
              discipline: formik.values?.specificType || '',
            },
            minorityStatus: {
              isMinorityInstitution: formik.values?.minorityStatus === 'yes',
              minorityCertificateDocument: {
                token: formik.values?.minorityStatusFileId,
                purpose: 'minorityCertificateDocument',
              },
            },
            studentEnrollment: {
              male: formik.values?.maleStudents || '',
              female: formik.values?.femaleStudents || '',
              transgender: formik.values?.transgenderStudents || '',
              total: formik.values?.totalStudents || '',
            },
            previousAccreditation: {
              isAccreditedBefore: formik.values?.previouslyAccredited === 'yes',
              accreditationRecords:
                formik.values?.previouslyAccredited === 'yes'
                  ? formik.values?.previouslyAccreditedYes.map((item) => ({
                      cycle: item.cycle || '',
                      grade: item.grade || '',
                      cgpa: item.cgpa || '',
                      declarationDate: item.declarationDate || '',
                    }))
                  : [],
            },
          };

          console.log('Payload for Step 1 (generalInformation):', generalInformationForUniversity);
          saveGeneralInformationForUniversityData(generalInformationForUniversity);
          // addGeneralInformation({ generalInformation }); // your API call or state update
          setActiveStep((prev) => prev + 1); // proceed to next step
        }
        break;
      case 2:
        if (formik.isValid) {
          const academicInformationForUniversity = {
            sraCompliance: {
              isOffersRecognizedPrograms: formik.values.isSRA === 'yes',
              recognizedPrograms:
                formik.values.isSRA === 'yes'
                  ? formik.values.sraRecognitions.map((item) => ({
                      selectedSra: item.sraRecognition,
                      recognitionDocument: {
                        token: item.isSRAFileId || '', // uploaded file token
                        purpose: 'recognizedProgram-recognitionDocument',
                      },
                    }))
                  : [],
            },
            academicSummary: {
              recognizedRegionalUnits:
                formik.values.hasRegionalCentre === 'yes'
                  ? formik.values.campuses.map((campus) => ({
                      isRecognized: true,
                      campusName: campus.nameofcampus || '',
                      approvalDocument: {
                        token: campus.uploadUGCFileId || '',
                        purpose: 'approvalDocument-1',
                      },
                      country: campus.country === 'yes' ? 'India' : 'Other',
                      state: campus.state || '',
                      address: campus.address || '',
                    }))
                  : [],
            },
            ugcRecognitionDetails: {
              section2F: {
                recognitionStatus: getStatusLabel(formik.values.section2f),
                recognitionDocument: {
                  token: formik.values.section2fFileUrl,
                  purpose: 'section2f-recognitionDocument',
                },
                dateOfRecognition: formik.values.section2fDate || '',
              },
              section12B: {
                recognitionStatus: getStatusLabel(formik.values.section12B),
                recognitionDocument: {
                  token: formik.values.section12BFileId,
                  purpose: 'section2f-recognitionDocument',
                },
                dateOfRecognition: formik.values.section12BDate || '',
              },
              section3: {
                recognitionStatus: getStatusLabel(formik.values.section3),
                recognitionDocument: {
                  token: formik.values.section3FileId,
                  purpose: 'section2f-recognitionDocument',
                },
                dateOfRecognition: formik.values.section3Date || '',
              },
            },
            parentMinistryJurisdiction: {
              isUnderJurisdiction: formik.values.isUniversityministry === 'yes',
              jurisdictionType: formik.values.isUniversitystatecentral || '',
              nameOfTheMinistry: formik.values.nameofministry || '',
              jurisdictionDocument: {
                token: formik.values.isministryFileId || '',
                purpose: 'section2f-recognitionDocument',
              },
            },
            academicProgramDetails: {
              totalProgramsByLevel: formik.values.programmes.map((prog) => ({
                level: prog.level,
                numberOfPrograms: prog.numberOfProgrammes,
              })),
              programDisciplinesByLevel: formik.values.programmes.reduce((acc, prog) => {
                if (prog.level) {
                  acc[prog.level] = prog.disciplines.map((disc) => ({
                    degreeName: disc.degree || '',
                    departmentName: disc.department || '',
                    specializationName: disc.specialization || '',
                    sraRecognitionStatus: disc.SRARecognition || '',
                  }));
                }
                return acc;
              }, {}),
            },
          };

          console.log('Payload for Step 2:', academicInformationForUniversity);
          saveAcademicInformationForUniversityData(academicInformationForUniversity);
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
                purpose: 'affidavitDocument',
              },
              gstNumber: formik.values.gstNumber || '',
              isPaymentCompleted: true,
            },
            stepsCompleted: 4,
            databaseVersion: '3.0.0',
          };
          saveDeclationPaymentData(declarationAndPayment);
          console.log('✅ Final Submission Payload:', declarationAndPayment);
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

  const getSateOptions = () => {
    fetchAllStates()
      .then((res) => {
        console.log('res', res);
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
        console.log(':Errror fetchAllStates', err);
      })
      .finally(() => {});
  };

  useEffect(() => {
    if (instituteDetails) {
      getinstitutedData();
    }
    getSateOptions();
  }, [instituteDetails]);

  const handleOpenPreview = () => setIsPreviewOpen(true);
  const handleClosePreview = () => setIsPreviewOpen(false);
  const handleEditStep = (stepIndex) => {
    setActiveStep(stepIndex);
    handleClosePreview();
  };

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
              <Box mx={2} display={'flex'} justifyContent={'flex-end'} alignItems={'center'}>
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
                    formik.values[`step${activeStep}`] !== null && activeStep === steps.length
                      ? 'warning'
                      : 'primary'
                  }
                  // disabled={!formik.isValid}
                  sx={{ ...buttonStyle, mx: 2 }}
                >
                  {activeStep === steps.length - 1 ? 'Save' : 'Save & Next'}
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
                  The details provided may be saved before submission. Click Preview button to
                  review all the information you’ve entered before final submission.{requireSpan()}
                </Typography>
              </Grid>
              <Grid size={12}>
                <Box mx={2} display={'flex'} justifyContent={'flex-end'} alignItems={'center'}>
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
      <UniversityPreview
        open={isPreviewOpen}
        onClose={handleClosePreview}
        values={formik.values}
        steps={steps}
        onEdit={handleEditStep}
      />
    </LayoutRegistration>
  );
}
