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
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import { STATUS_CLARIFICATIONS } from "@/components/Clarification/clarificationConstants";
import { useTranslation } from "react-i18next";
import Divider from "@mui/material/Divider";

function UniversityEditPages({
  previewData,
  clarificationId,
  summaryData,
  status,
}) {
  const { userInfo } = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);
  const { t } = useTranslation();
  const userRegId = userInfo?.family_name;
  const router = useRouter();
  const [requireFieldData, setRequireFieldData] = useState({});
  const { notify } = useNotifier();
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [showSubmitButton, setShowSubmitButton] = useState(true);
  const [isUpadte, setUIsUpadte] = useState("");

  const institutionType = previewData?.basicDetails?.institutionType;
  const institutionId = userInfo?.instituteId;

  const isCollege = institutionType === "College";

  const dynamicPreviewSteps = [
    "Basic_Eligibility",
    isCollege ? "General_Details" : "General_Information",
    isCollege ? "Academic_Details" : "Academic_Information",
    "Declaration_Payment",
  ];

  const statusClarificationUpdate = async () => {
    setDialogOpen(false);
    try {
      const data = statusClarification(
        clarificationId,
        institutionId,
        "clarification_submitted"
      );
      notify({
        message: data?.message || `Response Submiited`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      router.reload();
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
      const res = await getSummaryData(clarificationId, institutionId);
      setShowSubmitButton(validateClarifications(res)?.valid);
    } catch (error) {
      console.error(error);
    }
  };

  const getClarificationStepAllData = async (clarificationId) => {
    try {
      const res = await getClarificationStepAll(clarificationId, institutionId);
      setRequireFieldData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  let validateClarifications = (data) => {
    for (const key of Object.keys(data)) {
      const arr = data[key];
      if (!Array.isArray(arr)) continue;

      for (const obj of arr) {
        if (
          !obj.clarificationResponse ||
          obj.clarificationResponse.trim() === ""
        ) {
          return { valid: false, fieldName: obj.fieldName };
        }
      }
    }

    return { valid: true };
  };

  useEffect(() => {
    if (clarificationId !== undefined) {
      getClarificationStepAllData(clarificationId);
      getClarificationStepAllDataSummary(clarificationId);
    }
  }, [clarificationId]);

  useMemo(() => {
    getClarificationStepAllDataSummary(clarificationId);
  }, [isUpadte]);

  const renderEditComponent = (stepName) => {
    switch (stepName) {
      case "Basic_Eligibility":
        return (
          <BasicEligibility
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.basicEligibility}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.basicEligibility}
            setExpandedIndex={setExpandedIndex}
            status={
              status == STATUS_CLARIFICATIONS?.SUBMITTED ||
              status == STATUS_CLARIFICATIONS?.CLOSED ||
              status == STATUS_CLARIFICATIONS?.REVIEW
            }
            setUIsUpadte={setUIsUpadte}
          />
        );
      case "General_Information":
      case "General_Details":
        return (
          <GeneralInformation
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.generalInformation}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.generalInformation}
            setExpandedIndex={setExpandedIndex}
            status={
              status == STATUS_CLARIFICATIONS?.SUBMITTED ||
              status == STATUS_CLARIFICATIONS?.CLOSED ||
              status == STATUS_CLARIFICATIONS?.REVIEW
            }
            setUIsUpadte={setUIsUpadte}
          />
        );
      case "Academic_Information":
      case "Academic_Details":
        return (
          <AcademicInformation
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.academicInformation}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.academicInformation}
            setExpandedIndex={setExpandedIndex}
            status={
              status == STATUS_CLARIFICATIONS?.SUBMITTED ||
              status == STATUS_CLARIFICATIONS?.CLOSED ||
              status == STATUS_CLARIFICATIONS?.REVIEW
            }
            setUIsUpadte={setUIsUpadte}
          />
        );
      case "Declaration_Payment":
        return (
          <DeclarationPayment
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.declarationAndPayment}
            setExpandedIndex={setExpandedIndex}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.declarationAndPayment}
            status={
              status == STATUS_CLARIFICATIONS?.SUBMITTED ||
              status == STATUS_CLARIFICATIONS?.CLOSED ||
              status == STATUS_CLARIFICATIONS?.REVIEW
            }
            setUIsUpadte={setUIsUpadte}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Box>
        <Divider variant="middle" sx={{ my: 1 }}>
          <Typography variant="h6" color="info">
            {t("IRBA")}{" "}
            {status == STATUS_CLARIFICATIONS?.CREATE ||
            status == STATUS_CLARIFICATIONS?.REQUIRED
              ? t("Edit Details")
              : t("Submitted history")}
          </Typography>
        </Divider>
        {dynamicPreviewSteps?.map((stepName, index) => (
          <Accordion
            key={stepName}
            expanded={expandedIndex === index}
            onChange={() =>
              setExpandedIndex((prev) => (prev === index ? null : index))
            }
            sx={{
              "&:before": { display: "none" },
              boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
              borderRadius: 2,
              mb: 1,
              p: 0.3,
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">{t(stepName)}</Typography>
            </AccordionSummary>
            <AccordionDetails
              sx={{
                border: "2px solid #162F6A",
                borderRadius: "12px",
                p: 3,
                backgroundColor: "#fff",
              }}
            >
              {renderEditComponent(stepName)}
            </AccordionDetails>
          </Accordion>
        ))}

        <Grid
          container
          justifyContent="center"
          sx={{ mt: 2 }}
          size={{ xs: 12 }}
        >
          <Grid item>
            <Button
              sx={{ borderRadius: 2 }}
              disabled={
                status == STATUS_CLARIFICATIONS?.SUBMITTED ||
                status == STATUS_CLARIFICATIONS?.CLOSED ||
                status == STATUS_CLARIFICATIONS?.REVIEW ||
                !showSubmitButton
              }
              variant="contained"
              color="success"
              onClick={() => {
                setDialogOpen(true);
              }}
            >
              {t("Submit to Coordinator")}
            </Button>
          </Grid>
        </Grid>
      </Box>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        aria-labelledby="delete-dialog-title"
      >
        <DialogTitle id="delete-dialog-title">
          Confirmation Message:
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            You are about to submit the clarifications response to the
            coordinator. No changes are allowed once submitted.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            color="error"
            onClick={() => setDialogOpen(false)}
            variant="outlined"
          >
            {t("Cancel")}
          </Button>
          <Button
            onClick={statusClarificationUpdate}
            color="success"
            variant="contained"
            autoFocus
          >
            {t("Submit")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default UniversityEditPages;
