import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Breadcrumbs,
  Link,
  Typography,
  CircularProgress,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import RegistrationStepsView from "./RegistrationStepsView";
import ClarificationTableView from "./ClarificationTable";
import DashboardView from "../DashboardView";

import CollegePreview from "../IrbaRegistrationModel/RegistrationsCollege/CollegePreview";
import UniversityPreview from "../IrbaRegistrationModel/RegistrationsUniversity/UniversityPreview";
import { setLoader } from "@/store/uiHelperSlice";
import { getInstituteDetails } from "@/lib/axiosApiServices";
import { useDispatch } from "react-redux";
import { useAuth } from "@/context/AuthContext";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useTranslation } from "react-i18next";
// import { getInstituteDetails } from "@/lib/axiosApiServices";

const MainContent = ({ activeView, clarificationData }) => {
  const { userInfo } = useAuth();
  const { t } = useTranslation();
  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const [error, setError] = useState(false);
  const institutionData = userInfo?.instituteId;

  // console.log("previewData1235468", previewData);

  useEffect(() => {
    if (institutionData) {
      dispatch(setLoader(true));
      getInstituteDetails(institutionData)
        .then((res) => {
          if (res) {
            setPreviewData(res);
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
              err ||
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
          dispatch(setLoader(false));
        });
    }
  }, [institutionData]);

  const handleEdit = (stepIndex, steps) => {
    alert(`Edit button clicked for step: ${steps[stepIndex]}`);
  };

  // Helper function to render the correct preview component
  const renderPreviewComponent = () => {
    if (loading) {
      return (
        <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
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
    const isCollege = institutionType === "College";

    // const dynamicPreviewSteps = [
    //   t("Basic_Eligibility"),
    //   isCollege ? t("General_Details") : "General Information",
    //   isCollege ? t("Acadamic_Details") : "Academic Information",
    //   t("Declaration_Payment"),
    // ];

    const dynamicPreviewSteps = [
      "Basic_Eligibility",
      isCollege ? "General_Details" : "General_Information",
      isCollege ? "Acadamic_Details" : "Academic_Information", // Corrected: "Academic_Details"
      "Declaration_Payment",
    ];
    // --- END OF DYNAMIC STEP GENERATION ---

    const commonProps = {
      previewData: previewData,
      steps: dynamicPreviewSteps, // Pass the new DYNAMIC array
      // Pass a modified onEdit that includes the dynamic steps
      onEdit: (stepIndex) => handleEdit(stepIndex, dynamicPreviewSteps),
      setPreviewData: setPreviewData,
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
      sx={{
        flexGrow: 1,
        p: 4,
        // bgcolor: "background.default",
        borderRadius: "10px",
      }}
    >
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
        sx={{ mb: 4 }}
      >
        <Link underline="hover" color="inherit" href="#">
          {t("Home")}
        </Link>
        <Link underline="hover" color="inherit" href="#">
          {t("IRBA")}
        </Link>
        <Typography color="text.primary" fontWeight="bold">
          {t(activeView)}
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
