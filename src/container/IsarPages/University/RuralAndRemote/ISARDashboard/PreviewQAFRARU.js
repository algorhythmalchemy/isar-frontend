import React, { useState } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { useTranslation } from "react-i18next";

import NaaCLoader from "@/components/NaaCLoader";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import {
  getCurriculum,
  getExtendedCurricularEngagements,
  getFacultyResources,
  getFinancialResourcesManagement,
  getGovernanceAdministration,
  getInfrastructure,
  getLearningTeaching,
  getResearchInnovationOutcomes,
  getStudentOutcomes,
  getSustainabilityOutcomes,
  getUniquenessImpact,
} from "@/container/IsarPages/ISARAPIServices";

import PreviewCurriculumRARU from "./PreviewCurriculumRARU";
import PreviewExtendedCurricularRARU from "./PreviewExtendedCurricularRARU";
import PreviewFacultyResourcesRARU from "./PreviewFacultyResourcesRARU";
import PreviewFinancialResourcesRARU from "./PreviewFinancialResourcesRARU";
import PreviewGovernanceAndAdministrationRARU from "./PreviewGovernanceAndAdministrationRARU";
import PreviewInfrastructureRARU from "./PreviewInfrastructureRARU";
import PreviewLearningAndTeachingRARU from "./PreviewLearningAndTeachingRARU";
import PreviewResearchAndInnovationRARU from "./PreviewResearchAndInnovationRARU";
import PreviewStudentOutcomesRARU from "./PreviewStudentOutcomesRARU";
import PreviewSustainabilityOutcomesRARU from "./PreviewSustainabilityOutcomesRARU";
import PreviewUniquenessImpactRARU from "./PreviewUniquenessImpactRARU";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

const PreviewQAFRARU = () => {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expandedPanel, setExpandedPanel] = useState(null);

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedPanel(isExpanded ? panel : null);

    if (isExpanded) {
      switch (panel) {
        case "curriculum":
          if (!previewData?.curriculum) fetchCurriculumU();
          break;
        case "faculty":
          if (!previewData?.faculty) fetchFacultyResourcesU();
          break;
        case "infrastructure":
          if (!previewData?.infrastructure) fetchInfrasturctureU();
          break;
        case "financialResource":
          if (!previewData?.financialResource) fetchFinancialResourcesU();
          break;
        case "learningTeaching":
          if (!previewData?.learningTeaching) fetchLearningAndTeachingU();
          break;
        case "extendedCurricular":
          if (!previewData?.extendedCurricular) fetchExtendedCurricularU();
          break;
        case "governanceAdministration":
          if (!previewData?.governanceAdministration)
            fetchGovernanceAndAdministrationU();
          break;
        case "studentOutcome":
          if (!previewData?.studentOutcome) fetchStudentOutcomesU();
          break;
        case "researchInnovation":
          if (!previewData?.researchInnovation) fetchResearchAndInnovationU();
          break;
        case "sustainabilityOutcomes":
          if (!previewData?.sustainabilityOutcomes)
            fetchSustainabilityOutcomesU();
          break;
        case "uniquenessImpact":
          if (!previewData?.uniquenessImpact) fetchUniquenessImpactU();
          break;
        default:
          break;
      }
    }
  };

  const fetchCurriculumU = () => {
    if (!InstId) return;
    setLoading(true);
    getCurriculum(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({ ...prev, curriculum: res }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchFacultyResourcesU = () => {
    if (!InstId) return;
    setLoading(true);
    getFacultyResources(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({ ...prev, faculty: res }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchInfrasturctureU = () => {
    if (!InstId) return;
    setLoading(true);
    getInfrastructure(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({ ...prev, infrastructure: res }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchFinancialResourcesU = () => {
    if (!InstId) return;
    setLoading(true);
    getFinancialResourcesManagement(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({ ...prev, financialResource: res }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchLearningAndTeachingU = () => {
    if (!InstId) return;
    setLoading(true);
    getLearningTeaching(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({ ...prev, learningTeaching: res }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchExtendedCurricularU = () => {
    if (!InstId) return;
    setLoading(true);
    getExtendedCurricularEngagements(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({ ...prev, extendedCurricular: res }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchGovernanceAndAdministrationU = () => {
    if (!InstId) return;
    setLoading(true);
    getGovernanceAdministration(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({
            ...prev,
            governanceAdministration: res,
          }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchStudentOutcomesU = () => {
    if (!InstId) return;
    setLoading(true);
    getStudentOutcomes(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({
            ...prev,
            studentOutcome: res,
          }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchResearchAndInnovationU = () => {
    if (!InstId) return;
    setLoading(true);
    getResearchInnovationOutcomes(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({
            ...prev,
            researchInnovation: res,
          }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchSustainabilityOutcomesU = () => {
    if (!InstId) return;
    setLoading(true);
    getSustainabilityOutcomes(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({
            ...prev,
            sustainabilityOutcomes: res,
          }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchUniquenessImpactU = () => {
    if (!InstId) return;
    setLoading(true);
    getUniquenessImpact(InstId, API_VARIANT_TYPE?.RAR_UNIVERSITY)
      .then((res) => {
        if (res) {
          setPreviewData((prev) => ({
            ...prev,
            uniquenessImpact: res,
          }));
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Box>
      {loading && <NaaCLoader />}
      <Box>
        {/* A. Input Attribute */}
        <Paper elevation={3} sx={{ padding: 2, marginBottom: 2 }}>
          <Typography variant="h6">{t("A. Input Attribute")}</Typography>
        </Paper>

        {/* 1. Curriculum */}
        <Accordion
          expanded={expandedPanel === "curriculum"}
          onChange={handleAccordionChange("curriculum")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("1. Curriculum")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewCurriculumRARU formData={previewData?.curriculum} />
          </AccordionDetails>
        </Accordion>

        {/* 2. Faculty Resources */}
        <Accordion
          expanded={expandedPanel === "faculty"}
          onChange={handleAccordionChange("faculty")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("2. Faculty Resources")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewFacultyResourcesRARU formData={previewData?.faculty} />
          </AccordionDetails>
        </Accordion>

        {/* 3. Infrastructure */}
        <Accordion
          expanded={expandedPanel === "infrastructure"}
          onChange={handleAccordionChange("infrastructure")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("3. Infrastructure")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewInfrastructureRARU formData={previewData?.infrastructure} />
          </AccordionDetails>
        </Accordion>

        {/* 4. Financial Resources & Management */}
        <Accordion
          expanded={expandedPanel === "financialResource"}
          onChange={handleAccordionChange("financialResource")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("4. Financial Resources & Management")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewFinancialResourcesRARU
              formData={previewData?.financialResource}
            />
          </AccordionDetails>
        </Accordion>

        {/* B. Process Attribute */}
        <Paper elevation={3} sx={{ padding: 2, marginTop: 3, marginBottom: 2 }}>
          <Typography variant="h6">{t("B. Process Attribute")}</Typography>
        </Paper>

        {/* 5. Learning And Teaching */}
        <Accordion
          expanded={expandedPanel === "learningTeaching"}
          onChange={handleAccordionChange("learningTeaching")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("5. Learning & Teaching")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewLearningAndTeachingRARU
              formData={previewData?.learningTeaching}
            />
          </AccordionDetails>
        </Accordion>

        {/* 6. Extended Curricular Engagements */}
        <Accordion
          expanded={expandedPanel === "extendedCurricular"}
          onChange={handleAccordionChange("extendedCurricular")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("6. Extended Curricular Engagements")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewExtendedCurricularRARU
              formData={previewData?.extendedCurricular}
            />
          </AccordionDetails>
        </Accordion>

        {/* 7. Governance ANd Adminsitration */}
        <Accordion
          expanded={expandedPanel === "governanceAdministration"}
          onChange={handleAccordionChange("governanceAdministration")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("7. Governance & Administration")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewGovernanceAndAdministrationRARU
              formData={previewData?.governanceAdministration}
            />
          </AccordionDetails>
        </Accordion>

        {/* C. Outcome Attribute */}
        <Paper elevation={3} sx={{ padding: 2, marginTop: 3, marginBottom: 2 }}>
          <Typography variant="h6">{t("C. Outcome Attribute")}</Typography>
        </Paper>

        {/* 8. Student Outcomes */}
        <Accordion
          expanded={expandedPanel === "studentOutcome"}
          onChange={handleAccordionChange("studentOutcome")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("8. Student Outcomes")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewStudentOutcomesRARU
              formData={previewData?.studentOutcome}
            />
          </AccordionDetails>
        </Accordion>

        {/* 9. Research And Innovation Outcomes */}
        <Accordion
          expanded={expandedPanel === "researchInnovation"}
          onChange={handleAccordionChange("researchInnovation")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("9. Research & Innovation Outcomes")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewResearchAndInnovationRARU
              formData={previewData?.researchInnovation}
            />
          </AccordionDetails>
        </Accordion>

        {/* 10. Sustainability Outcomes */}
        <Accordion
          expanded={expandedPanel === "sustainabilityOutcomes"}
          onChange={handleAccordionChange("sustainabilityOutcomes")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>
              {t("10. Sustainability Outcomes including Green Initiatives")}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewSustainabilityOutcomesRARU
              formData={previewData?.sustainabilityOutcomes}
            />
          </AccordionDetails>
        </Accordion>

        {/* D. Extended Attribute */}
        <Paper elevation={3} sx={{ padding: 2, marginTop: 3, marginBottom: 2 }}>
          <Typography variant="h6">{t("D. Extended Attribute")}</Typography>
        </Paper>

        {/* 11. Uniqueness Impact */}
        <Accordion
          expanded={expandedPanel === "uniquenessImpact"}
          onChange={handleAccordionChange("uniquenessImpact")}
          sx={{
            backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            color: (theme) => ` ${theme.palette.common.black}`,
            border: 0.2,
            "&:before": { display: "none" },
            borderRadius: "12px",
            my: 1,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("11. Uniqueness-Impact/Situatedness")}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <PreviewUniquenessImpactRARU
              formData={previewData?.uniquenessImpact}
            />
          </AccordionDetails>
        </Accordion>
      </Box>
    </Box>
  );
};

export default PreviewQAFRARU;
