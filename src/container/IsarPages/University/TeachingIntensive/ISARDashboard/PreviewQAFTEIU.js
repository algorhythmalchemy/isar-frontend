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

import PreviewCurriculumTEIU from "./PreviewCurriculumTEIU";
import PreviewExtendedCurricularTEIU from "./PreviewExtendedCurricularTEIU";
import PreviewFacultyResourcesTEIU from "./PreviewFacultyResourcesTEIU";
import PreviewFinancialResourcesTEIU from "./PreviewFinancialResourcesTEIU";
import PreviewGovernanceAndAdministrationTEIU from "./PreviewGovernanceAndAdministrationTEIU";
import PreviewInfrastructureTEIU from "./PreviewInfrastructureTEIU";
import PreviewLearningAndTeachingTEIU from "./PreviewLearningAndTeachingTEIU";
import PreviewResearchAndInnovationTEIU from "./PreviewResearchAndInnovationTEIU";
import PreviewStudentOutcomesTEIU from "./PreviewStudentOutcomesTEIU";
import PreviewSustainabilityOutcomesTEIU from "./PreviewSustainabilityOutcomesTEIU";
import PreviewUniquenessImpactTEIU from "./PreviewUniquenessImpactTEIU";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

const PreviewQAFTEIU = () => {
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
    getCurriculum(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getFacultyResources(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getInfrastructure(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getFinancialResourcesManagement(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getLearningTeaching(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getExtendedCurricularEngagements(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getGovernanceAdministration(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getStudentOutcomes(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getResearchInnovationOutcomes(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getSustainabilityOutcomes(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
    getUniquenessImpact(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
            horizontal: "right",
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
        <Paper
          elevation={3}
          sx={{
            padding: 2,
            marginTop: 3,
            marginBottom: 2,
            borderRadius: 2,
            backgroundColor: "#162F6A",
            color: "#fff",
          }}
        >
          <Typography variant="h6">{t("A. Input Attribute")}</Typography>
        </Paper>

        {/* 1. Curriculum */}
        <Accordion
          expanded={expandedPanel === "curriculum"}
          onChange={handleAccordionChange("curriculum")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("1. Curriculum")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewCurriculumTEIU formData={previewData?.curriculum} />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 2. Faculty Resources */}
        <Accordion
          expanded={expandedPanel === "faculty"}
          onChange={handleAccordionChange("faculty")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("2. Faculty Resources")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewFacultyResourcesTEIU formData={previewData?.faculty} />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 3. Infrastructure */}
        <Accordion
          expanded={expandedPanel === "infrastructure"}
          onChange={handleAccordionChange("infrastructure")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("3. Infrastructure")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewInfrastructureTEIU
                formData={previewData?.infrastructure}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 4. Financial Resources & Management */}
        <Accordion
          expanded={expandedPanel === "financialResource"}
          onChange={handleAccordionChange("financialResource")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("4. Financial Resources & Management")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewFinancialResourcesTEIU
                formData={previewData?.financialResource}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* B. Process Attribute */}
        <Paper
          elevation={3}
          sx={{
            padding: 2,
            marginTop: 3,
            marginBottom: 2,
            borderRadius: 2,
            backgroundColor: "#162F6A",
            color: "#fff",
          }}
        >
          <Typography variant="h6">{t("B. Process Attribute")}</Typography>
        </Paper>

        {/* 5. Learning And Teaching */}
        <Accordion
          expanded={expandedPanel === "learningTeaching"}
          onChange={handleAccordionChange("learningTeaching")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("5. Learning & Teaching")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewLearningAndTeachingTEIU
                formData={previewData?.learningTeaching}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 6. Extended Curricular Engagements */}
        <Accordion
          expanded={expandedPanel === "extendedCurricular"}
          onChange={handleAccordionChange("extendedCurricular")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("6. Extended Curricular Engagements")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewExtendedCurricularTEIU
                formData={previewData?.extendedCurricular}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 7. Governance ANd Adminsitration */}
        <Accordion
          expanded={expandedPanel === "governanceAdministration"}
          onChange={handleAccordionChange("governanceAdministration")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("7. Governance & Administration")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewGovernanceAndAdministrationTEIU
                formData={previewData?.governanceAdministration}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* C. Outcome Attribute */}
        <Paper
          elevation={3}
          sx={{
            padding: 2,
            marginTop: 3,
            marginBottom: 2,
            borderRadius: 2,
            backgroundColor: "#162F6A",
            color: "#fff",
          }}
        >
          <Typography variant="h6">{t("C. Outcome Attribute")}</Typography>
        </Paper>

        {/* 8. Student Outcomes */}
        <Accordion
          expanded={expandedPanel === "studentOutcome"}
          onChange={handleAccordionChange("studentOutcome")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("8. Student Outcomes")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewStudentOutcomesTEIU
                formData={previewData?.studentOutcome}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 9. Research And Innovation Outcomes */}
        <Accordion
          expanded={expandedPanel === "researchInnovation"}
          onChange={handleAccordionChange("researchInnovation")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("9. Research & Innovation Outcomes")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewResearchAndInnovationTEIU
                formData={previewData?.researchInnovation}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 10. Sustainability Outcomes */}
        <Accordion
          expanded={expandedPanel === "sustainabilityOutcomes"}
          onChange={handleAccordionChange("sustainabilityOutcomes")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>
              {t("10. Sustainability Outcomes including Green Initiatives")}
            </Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewSustainabilityOutcomesTEIU
                formData={previewData?.sustainabilityOutcomes}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* D. Extended Attribute */}
        <Paper
          elevation={3}
          sx={{
            padding: 2,
            marginTop: 3,
            marginBottom: 2,
            borderRadius: 2,
            backgroundColor: "#162F6A",
            color: "#fff",
          }}
        >
          <Typography variant="h6">{t("D. Extended Attribute")}</Typography>
        </Paper>

        {/* 11. Uniqueness Impact */}
        <Accordion
          expanded={expandedPanel === "uniquenessImpact"}
          onChange={handleAccordionChange("uniquenessImpact")}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
            borderRadius: 2,
            mb: 1,
            p: 0.3,
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>{t("11. Uniqueness-Impact/Situatedness")}</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              border: "2px solid #162F6A",
              borderRadius: "12px",
              p: 3,
              backgroundColor: "#EDEEFC",
            }}
          >
            <Box
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: "12px",
                padding: "24px",
                backgroundColor: "#fff",
              }}
            >
              <PreviewUniquenessImpactTEIU
                formData={previewData?.uniquenessImpact}
              />
            </Box>
          </AccordionDetails>
        </Accordion>
      </Box>
    </Box>
  );
};

export default PreviewQAFTEIU;
