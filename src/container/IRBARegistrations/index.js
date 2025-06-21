import LayoutRegistration from '@/components/MainLayout/LayoutRegistration';
import Box from '@mui/material/Box';
import React, { useEffect, useState } from 'react';
import BasicEligibilityForm from './BasicEligibilityForm';
import SraComplianceForm from './SraComplianceForm';
import ProfileInformationForm from './ProfileInformationForm';
import AcademicInformation from './AcademicInformation';
import IQACDirectorDetails from './IQACDirectorDetails';
import StepperHeader from './StepperHeader';
import { getinstitutedetails, UploadFile } from '@/lib/axiosApiServices';
import { useAuth } from '@/context/AuthContext';
import { useDispatch, useSelector } from 'react-redux';
import { setInstituteDetails } from '@/store/instituteSlice';

const steps = ['Basic Eligibility', 'SRA Compliance', 'Profile Information'];

// Function to get content for the current step
function getStepContent(step) {
  switch (step) {
    case 0:
      return <BasicEligibilityForm />;
    case 1:
      return <SraComplianceForm />;
    case 2:
      return <ProfileInformationForm />;
    default:
      return 'Unknown step';
  }
}

export default function IRBARegistrations() {
  const { authenticated, userInfo } = useAuth();
  const [activeStep, setActiveStep] = useState(0); // Start with the first step
  const overallProgress = 55; // As per the image, this seems static for step 1
  const [formSteps, setFromSteps] = useState({});
  const [uploadedFileRes, setUploadedFileRes] = useState([]);
  console.log('userInfo', userInfo);
  const handleNext = () => {
    setActiveStep(activeStep - 1);
  };
  const handleBack = () => {
    setActiveStep(0);
  };

  const dispatch = useDispatch();
  const instituteDetails = useSelector((state) => state.institute.instituteDetails);
  console.log('instituteDetails', instituteDetails);
  const getinstitutedData = async () => {
    try {
      const response = await getinstitutedetails(userInfo.username);
      dispatch(setInstituteDetails(response));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (authenticated) {
      getinstitutedData();
    }
  }, [authenticated]);

  const handleUpload = async (file) => {
    if (!file) {
      return { success: false, error: 'No file provided.' };
    }
    if (!file.name.toLowerCase().endsWith('.pdf') || file.type !== 'application/pdf') {
      return { success: false, error: 'Only PDF files are allowed.' };
    }
    if (!instituteDetails?.id) {
      return { success: false, error: 'User ID is missing.' };
    }
    const formData = new FormData();
    formData.append('file', file); // NOTE: send actual file object, not name
    formData.append('userId', instituteDetails?.id);
    formData.append('mediaPurpose', 'testing');
    console.log('formData', formData);
    try {
      const res = await UploadFile(formData);
      if (res?.status === 200 || res?.success) {
        setUploadedFileRes(res);
        return { success: true, message: 'PDF file uploaded successfully!' };
      } else {
        const errorMessage = res?.error || 'Unexpected server response.';
        setUploadedFileRes({ error: errorMessage });
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      console.error('Upload error:', error);
      let message = 'Failed to upload PDF file.';
      if (error.response?.status === 500) {
        message = 'Server error (500). Please try again later.';
      } else if (error.message === 'Network Error') {
        message = 'Network error. Please check your internet connection.';
      }
      setUploadedFileRes({ error: message });
      return { success: false, error: message };
    }
  };

  // const handleUpload = async (file) => {
  //   if (!file) {
  //     return { success: false, error: 'No file provided.' };
  //   }

  //   if (!file.name.toLowerCase().endsWith('.pdf') || file.type !== 'application/pdf') {
  //     return { success: false, error: 'Only PDF files are allowed.' };
  //   }

  //   if (!instituteDetails.id) {
  //     return { success: false, error: 'User ID is missing.' };
  //   }
  //   const formData = new FormData();
  //   formData.append('file', file);
  //   formData.append('userId', instituteDetails.id);
  //   formData.append('mediaPurpose', 'testing');

  //   try {
  //     const res = await UploadFile(formData);
  //     console.log('res', res);
  //     if (res?.status === 200 || res?.success) {
  //       setUploadedFileRes((prev) => [...prev, res.data]);
  //       return res;
  //     } else {
  //       const errorMessage = res?.error || 'Unexpected server response.';
  //       return { success: false, error: errorMessage };
  //     }
  //   } catch (error) {
  //     console.error('Upload error:', error);

  //     let message = 'Failed to upload PDF file.';
  //     if (error.response?.status === 500) {
  //       message = 'Server error (500). Please try again later.';
  //     } else if (error.message === 'Network Error') {
  //       message = 'Network error. Please check your internet connection.';
  //     }

  //     return { success: false, error: message };
  //   }
  // };

  console.log('uploadedFileRes', uploadedFileRes);

  return (
    <LayoutRegistration title="Institutional Registration for Basic Accreditation (IRBA) UNIVERSITIES">
      <StepperHeader />
      {activeStep === 0 && (
        <Box>
          <BasicEligibilityForm handleUpload={handleUpload} />
          <SraComplianceForm handleUpload={handleUpload} />
          <ProfileInformationForm
            handleNext={handleNext}
            handleBack={handleBack}
            handleUpload={handleUpload}
          />
        </Box>
      )}
      {activeStep === 1 && (
        <Box>
          <AcademicInformation handleNext={handleNext} handleBack={handleBack} />
        </Box>
      )}
      {activeStep === 2 && (
        <Box>
          <IQACDirectorDetails handleNext={handleNext} handleBack={handleBack} />
        </Box>
      )}
    </LayoutRegistration>
  );
}
