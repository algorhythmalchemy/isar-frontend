import React, { useEffect, useMemo, useState } from "react";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Grid from "@mui/material/Grid";
import BasicEligibilityCollege from "./ClarificationEditPage/BasicEligibilityCollege";
import GeneralInformationCollege from "./ClarificationEditPage/GeneralInformationCollege";
import AcademicInformationCollege from "./ClarificationEditPage/AcademicInformationCollege";
import DeclarationPaymentCollege from "./ClarificationEditPage/DeclarationPaymentCollege";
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
import DialogContentText from "@mui/material/DialogContentText";
import Divider from "@mui/material/Divider";
import { STATUS_CLARIFICATIONS } from "@/components/Clarification/clarificationConstants";
import { useTranslation } from "react-i18next";

function CollegeEditPage({
  status,
  previewData,
  clarificationId,
  summaryData,
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const [requireFieldData, setRequireFieldData] = useState({});
  const { notify } = useNotifier();
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { userInfo } = useAuth();

  const institutionId = userInfo?.instituteId;

  const institutionType = previewData?.basicDetails?.institutionType;

  const isCollege = institutionType === "College";

  const dynamicPreviewSteps = [
    "Basic_Eligibility",
    isCollege ? "General_Details" : "General_Information",
    isCollege ? "Acadamic_Details" : "Acadamic_Information",
    "Declaration_Payment",
  ];

  function hasPendingClarification(obj) {
    if (obj && typeof obj === "object") {
      // If this object *is* a clarification node, check it:
      if (
        obj.hasOwnProperty("isClarificationRequired") &&
        obj.isClarificationRequired === true &&
        typeof obj.clarificationResponse === "string" &&
        obj.clarificationResponse.trim() === ""
      ) {
        return true;
      }

      // Otherwise, recurse into every property (and every array element)
      for (const key in obj) {
        if (hasPendingClarification(obj[key])) {
          return true;
        }
      }
    }
    return false;
  }

  const getClarificationStepAllData = async (clarificationId) => {
    try {
      const res = await getClarificationStepAll(clarificationId, institutionId);
      setRequireFieldData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };
  const statusClarificationUpdate = async () => {
    setDialogOpen(false);
    try {
      const data = statusClarification(
        clarificationId,
        institutionId,
        "clarification_submitted"
      );
      notify({
        message: data?.message || `Clarification Updated`,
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

  useEffect(() => {
    if (clarificationId !== undefined) {
      getClarificationStepAllData(clarificationId);
    }
  }, [clarificationId]);

  useEffect(() => {}, []);

  const renderEditComponent = (stepName) => {
    switch (stepName) {
      case "Basic_Eligibility":
        return (
          <BasicEligibilityCollege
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
          />
        );
      case "General_Details":
        return (
          <GeneralInformationCollege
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
          />
        );
      case "Acadamic_Details":
        return (
          <AcademicInformationCollege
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
          />
        );
      case "Declaration_Payment":
        return (
          <DeclarationPaymentCollege
            previewData={previewData}
            clarificationId={clarificationId}
            requireToUpadte={requireFieldData?.declarationAndPayment}
            onUpdate={() => setExpandedIndex(null)}
            summaryData={summaryData?.declarationAndPayment}
            setExpandedIndex={setExpandedIndex}
            status={
              status == STATUS_CLARIFICATIONS?.SUBMITTED ||
              status == STATUS_CLARIFICATIONS?.CLOSED ||
              status == STATUS_CLARIFICATIONS?.REVIEW
            }
          />
        );
      default:
        return null;
    }
  };
  return (
    <>
      <Grid size={12} mt={2}>
        <Divider variant="middle">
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
              <Typography variant="h6">{t(stepName)}</Typography>
            </AccordionSummary>
            <AccordionDetails>{renderEditComponent(stepName)}</AccordionDetails>
          </Accordion>
        ))}
      </Grid>
      <Grid container justifyContent="center" sx={{ mt: 2 }} size={{ xs: 12 }}>
        <Grid item>
          <Button
            disabled={
              status == STATUS_CLARIFICATIONS?.SUBMITTED ||
              status == STATUS_CLARIFICATIONS?.CLOSED ||
              status == STATUS_CLARIFICATIONS?.REVIEW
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
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        aria-labelledby="delete-dialog-title"
      >
        <DialogTitle id="delete-dialog-title">
          Confirmation of Clarification Submission
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to submit the clarification to the
            coordinator? Once submitted, it can not be edited.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            color="error"
            onClick={() => setDialogOpen(false)}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button
            onClick={statusClarificationUpdate}
            color="success"
            variant="contained"
            autoFocus
          >
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default CollegeEditPage;
