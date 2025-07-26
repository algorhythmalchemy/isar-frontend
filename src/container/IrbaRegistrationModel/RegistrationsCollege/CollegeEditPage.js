import React, { useEffect, useMemo, useState } from "react";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import dayjs from "dayjs";
import EditIcon from "@mui/icons-material/Edit";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import BasicEligibilityCollege from "./BasicEligibilityCollege";
import GeneralInformationCollege from "./GeneralInformationCollege";
import AcademicInformationCollege from "./AcademicInformationCollege";
import DeclarationPaymentCollege from "./DeclarationPaymentCollege";
import { useAuth } from "@/context/AuthContext";
import DialogActions from "@mui/material/DialogActions";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import {
  getClarificationStepAll,
  statusClarification,
} from "@/lib/axiosApiServices"; // Assuming this is your API service
import { useRouter } from "next/router";
import useNotifier from "@/components/NotifierProvider/useNotifier";

function CollegeEditPage({ previewData, clarificationId, summaryData }) {
  const { userInfo } = useAuth();

  const userRegId = userInfo?.family_name;
  const router = useRouter();
  const [requireFieldData, setRequireFieldData] = useState({});
  const { notify } = useNotifier();
  const [expandedIndex, setExpandedIndex] = useState(null);

  const institutionType = previewData?.basicDetails?.institutionType;

  const isCollege = institutionType === "College";

  const dynamicPreviewSteps = [
    "Basic Eligibility",
    isCollege ? "General Details" : "General Information",
    isCollege ? "Academic Details" : "Academic Information",
    "Declaration & Payment",
  ];

  const getClarificationStepAllData = async (clarificationId) => {
    try {
      const res = await getClarificationStepAll(clarificationId);
      setRequireFieldData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };
  const statusClarificationUpdate = async () => {
    try {
      const data = statusClarification(
        clarificationId,
        "clarification_submitted"
      );
      notify({
        message: data?.message || `Successfully Updated`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      router.push(`/clarification`);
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

  useEffect(() => {
    if (clarificationId !== undefined) {
      getClarificationStepAllData(clarificationId);
    }
  }, [clarificationId]);

  const renderEditComponent = (stepName) => {
    switch (stepName) {
      case "Basic Eligibility":
        return (
          <BasicEligibilityCollege
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.basicEligibility}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.basicEligibility}
            setExpandedIndex={setExpandedIndex}
          />
        );
      case "General Details":
        return (
          <GeneralInformationCollege
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.generalInformation}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.generalInformation}
            setExpandedIndex={setExpandedIndex}
          />
        );
      case "Academic Details":
        return (
          <AcademicInformationCollege
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.academicInformation}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.academicInformation}
            setExpandedIndex={setExpandedIndex}
          />
        );
      case "Declaration & Payment":
        return (
          <DeclarationPaymentCollege
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.declarationAndPayment}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.declarationAndPayment}
            setExpandedIndex={setExpandedIndex}
          />
        );
      default:
        return null;
    }
  };
  return (
    <>
      {dynamicPreviewSteps?.map((stepName, index) => (
        <Accordion
          key={index}
          expanded={expandedIndex === index}
          onChange={() =>
            setExpandedIndex((prev) => (prev === index ? null : index))
          }
          sx={{
            "&:before": { display: "none" },
            mb: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">{stepName}</Typography>
          </AccordionSummary>
          <AccordionDetails>{renderEditComponent(stepName)}</AccordionDetails>
        </Accordion>
      ))}

      <Grid container justifyContent="right" sx={{ mt: 2 }} size={{ xs: 12 }}>
        <Grid item>
          <Button
            disabled={clarificationId === undefined ? true : false}
            variant="contained"
            color="success"
            onClick={() => {
              if (clarificationId !== undefined) {
                statusClarificationUpdate();
              }
            }}
          >
            save
          </Button>
        </Grid>
      </Grid>
    </>
  );
}

export default CollegeEditPage;
