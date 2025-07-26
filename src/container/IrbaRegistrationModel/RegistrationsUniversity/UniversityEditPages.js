import React, { useEffect, useMemo, useState } from "react";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import {
  getClarificationStepAll,
  getSummaryData,
  statusClarification,
} from "@/lib/axiosApiServices"; // Assuming thi

import BasicEligibility from "./BasicEligibility";
import GeneralInformation from "./GeneralInformation";
import AcademicInformation from "./AcademicInformation";
import DeclarationPayment from "./DeclarationPayment";

import { useRouter } from "next/router";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useAuth } from "@/context/AuthContext";

function UniversityEditPages({ previewData, clarificationId, summaryData }) {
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

  const statusClarificationUpdate = async () => {
    try {
      const data = statusClarification(
        clarificationId,
        "clarification_submitted"
      );
      notify({
        message: `Successfully Updated`,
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

  const getClarificationStepAllDataSummary = async (clarificationId) => {
    try {
      const res = await getSummaryData(clarificationId);
      console.log(res, "summary data");
    } catch (error) {
      console.error(error);
    }
  };

  const getClarificationStepAllData = async (clarificationId) => {
    try {
      const res = await getClarificationStepAll(clarificationId);
      console.log(res?.data, "update data");
      setRequireFieldData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (clarificationId !== undefined) {
      getClarificationStepAllData(clarificationId);
      getClarificationStepAllDataSummary(clarificationId);
    }
  }, [clarificationId]);

  const renderEditComponent = (stepName) => {
    switch (stepName) {
      case "Basic Eligibility":
        return (
          <BasicEligibility
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.basicEligibility}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.basicEligibility}
            setExpandedIndex={setExpandedIndex}
          />
        );
      case "General Information":
      case "General Details":
        return (
          <GeneralInformation
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.generalInformation}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.generalInformation}
            setExpandedIndex={setExpandedIndex}
          />
        );
      case "Academic Information":
      case "Academic Details":
        return (
          <AcademicInformation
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
          <DeclarationPayment
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.declarationAndPayment}
            setExpandedIndex={setExpandedIndex}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.declarationAndPayment}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Box>
        {dynamicPreviewSteps?.map((stepName, index) => (
          <Accordion
            key={stepName}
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
              Save
            </Button>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default UniversityEditPages;
