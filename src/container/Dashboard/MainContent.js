import React, { useEffect, useState } from "react";
import { Box, Breadcrumbs, Link, Typography, CircularProgress } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import RegistrationStepsView from "./RegistrationStepsView";
import ClarificationTableView from "./ClarificationTable";
import DashboardView from "../DashboardView";

import { useInstituteDetails } from "@/context/InstituteDetailsContext";
import CollegePreview from "../IrbaRegistrationModel/RegistrationsCollege/CollegePreview";
import UniversityPreview from "../IrbaRegistrationModel/RegistrationsUniversity/UniversityPreview";
// import { useAuth } from "@/context/AuthContext";
// import { getInstituteDetails } from "@/lib/axiosApiServices";


const MainContent = ({ activeView, clarificationData }) => {
    const { previewData, loading, error } = useInstituteDetails();
    
  // const { userInfo } = useAuth();
  // const userRegId = userInfo?.family_name;

  // const [previewData, setPreviewData] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);

  // useEffect(() => {
  //   const controller = new AbortController();

  //   const fetchInstituteData = async () => {
  //     if (!userRegId) {
  //       setLoading(false);
  //       setError("User Registration ID not found.");
  //       return;
  //     }

  //     setLoading(true);
  //     setError(null);
  //     setPreviewData(null);

  //     try {
  //       const data = await getInstituteDetails(userRegId, { signal: controller.signal });
  //       if (data) {
  //         setPreviewData(data);
  //       } else {
  //         setError("No details found for this institute.");
  //       }
  //     } catch (err) {
  //       if (err.name !== 'CanceledError') {
  //         console.error("Error fetching institute details:", err);
  //         setError("Failed to fetch institute details. Please try again later.");
  //       }
  //     } finally {
  //       if (!controller.signal.aborted) {
  //         setLoading(false);
  //       }
  //     }
  //   };

  //   fetchInstituteData();

  //   return () => {
  //     controller.abort();
  //   };
  // }, [userRegId]);



  const handleEdit = (stepIndex, steps) => {
    alert(`Edit button clicked for step: ${steps[stepIndex]}`);
  };

  // Helper function to render the correct preview component
  const renderPreviewComponent = () => {
    if (loading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
          <CircularProgress />
        </Box>
      );
    }
    if (error) {
      return <Typography color="error">{error}</Typography>;
    }
    if (!previewData) {
      return <Typography>No data to display.</Typography>;
    }

    const institutionType = previewData?.basicDetails?.institutionType;

    // --- DYNAMIC STEP GENERATION ---
    // Here we create the steps array based on the fetched institutionType.
    const isCollege = institutionType === 'College';
    
    const dynamicPreviewSteps = [
      "Basic Eligibility",
      isCollege ? "General Details" : "General Information",
      isCollege ? "Academic Details" : "Academic Information",
      "Declaration & Payment",
    ];
    // --- END OF DYNAMIC STEP GENERATION ---

    const commonProps = {
      previewData: previewData,
      steps: dynamicPreviewSteps, // Pass the new DYNAMIC array
      // Pass a modified onEdit that includes the dynamic steps
      onEdit: (stepIndex) => handleEdit(stepIndex, dynamicPreviewSteps), 
    };

    if (institutionType === "University") {
      return <UniversityPreview {...commonProps} />;
    }
    
    if (institutionType === "College") {
      return <CollegePreview {...commonProps} />;
    }

    return (
      <Typography>
        Unknown institution type: {institutionType || "Not specified"}
      </Typography>
    );
  };

  return (
    <Box
      component="main"
      sx={{ flexGrow: 1, p: 4, bgcolor: "background.default" }}
    >
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
        sx={{ mb: 4 }}
      >
        <Link underline="hover" color="inherit" href="#">
          Home
        </Link>
        <Link underline="hover" color="inherit" href="#">
          Registration
        </Link>
        <Typography color="text.primary" fontWeight="bold">
          {activeView}
        </Typography>
      </Breadcrumbs>
      
      {/* Simplified main content rendering */}
      {activeView === "Dashboard" && <DashboardView />}
      {activeView === "Form" && renderPreviewComponent()}
      {activeView === "Clarification" && (
        <ClarificationTableView data={clarificationData} />
      )}
    </Box>
  );
};

export default MainContent;