import React, { useState } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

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

import PreviewCurriculumTEIATC from "./PreviewCurriculumTEIATC";
import PreviewExtendedCurricularTEIATC from "./PreviewExtendedCurricularTEIATC";
import PreviewFacultyResourcesTEIATC from "./PreviewFacultyResourcesTEIATC";
import PreviewFinancialResourcesTEIATC from "./PreviewFinancialResourcesTEIATC";
import PreviewGovernanceAndAdministrationTEIATC from "./PreviewGovernanceAndAdministrationTEIATC";
import PreviewInfrastructureTEIATC from "./PreviewInfrastructureTEIATC";
import PreviewLearningAndTeachingTEIATC from "./PreviewLearningAndTeachingTEIATC";
import PreviewResearchAndInnovationTEIATC from "./PreviewResearchAndInnovationTEIATC";
import PreviewStudentOutcomesTEIATC from "./PreviewStudentOutcomesTEIATC";
import PreviewSustainabilityOutcomesTEIATC from "./PreviewSustainabilityOutcomesTEIATC";
import PreviewUniquenessImpactTEIATC from "./PreviewUniquenessImpactTEIATC";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

const PreviewQAFTEIATC = () => {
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
          if (!previewData?.curriculum) fetchCurriculumTEIATC();
          break;
        case "faculty":
          if (!previewData?.faculty) fetchFacultyResourcesTEIATC();
          break;
        case "infrastructure":
          if (!previewData?.infrastructure) fetchInfrasturctureTEIATC();
          break;
        case "financialResource":
          if (!previewData?.financialResource) fetchFinancialResourcesTEIATC();
          break;
        case "learningTeaching":
          if (!previewData?.learningTeaching) fetchLearningAndTeachingTEIATC();
          break;
        case "extendedCurricular":
          if (!previewData?.extendedCurricular) fetchExtendedCurricularTEIATC();
          break;
        case "governanceAdministration":
          if (!previewData?.governanceAdministration)
            fetchGovernanceAndAdministrationTEIATC();
          break;
        case "studentOutcome":
          if (!previewData?.studentOutcome) fetchStudentOutcomesTEIATC();
          break;
        case "researchInnovation":
          if (!previewData?.researchInnovation)
            fetchResearchAndInnovationTEIATC();
          break;
        case "sustainabilityOutcomes":
          if (!previewData?.sustainabilityOutcomes)
            fetchSustainabilityOutcomesTEIATC();
          break;
        case "uniquenessImpact":
          if (!previewData?.uniquenessImpact) fetchUniquenessImpactTEIATC();
          break;
        default:
          break;
      }
    }
  };

  const fetchCurriculumTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getCurriculum(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchFacultyResourcesTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getFacultyResources(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchInfrasturctureTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getInfrastructure(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchFinancialResourcesTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getFinancialResourcesManagement(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchLearningAndTeachingTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getLearningTeaching(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchExtendedCurricularTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getExtendedCurricularEngagements(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchGovernanceAndAdministrationTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getGovernanceAdministration(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchStudentOutcomesTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getStudentOutcomes(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchResearchAndInnovationTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getResearchInnovationOutcomes(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchSustainabilityOutcomesTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getSustainabilityOutcomes(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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

  const fetchUniquenessImpactTEIATC = () => {
    if (!InstId) return;
    setLoading(true);
    getUniquenessImpact(InstId, API_VARIANT_TYPE?.TEI_AUTO_COLLEGE)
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
          <Typography variant="h6">{"A. Input Attribute"}</Typography>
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
            <Typography>{"1. Curriculum"}</Typography>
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
              <PreviewCurriculumTEIATC formData={previewData?.curriculum} />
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
            <Typography>{"2. Faculty Resources"}</Typography>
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
              <PreviewFacultyResourcesTEIATC formData={previewData?.faculty} />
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
            <Typography>{"3. Infrastructure"}</Typography>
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
              <PreviewInfrastructureTEIATC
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
            <Typography>{"4. Financial Resources & Management"}</Typography>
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
              <PreviewFinancialResourcesTEIATC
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
          <Typography variant="h6">{"B. Process Attribute"}</Typography>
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
            <Typography>{"5. Learning & Teaching"}</Typography>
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
              <PreviewLearningAndTeachingTEIATC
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
            <Typography>{"6. Extended Curricular Engagements"}</Typography>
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
              <PreviewExtendedCurricularTEIATC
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
            <Typography>{"7. Governance & Administration"}</Typography>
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
              <PreviewGovernanceAndAdministrationTEIATC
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
          <Typography variant="h6">{"C. Outcome Attribute"}</Typography>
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
            <Typography>{"8. Student Outcomes"}</Typography>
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
              <PreviewStudentOutcomesTEIATC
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
            <Typography>{"9. Research & Innovation Outcomes"}</Typography>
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
              <PreviewResearchAndInnovationTEIATC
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
              {"10. Sustainability Outcomes including Green Initiatives"}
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
              <PreviewSustainabilityOutcomesTEIATC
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
          <Typography variant="h6">{"D. Extended Attribute"}</Typography>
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
            <Typography>{"11. Uniqueness‑Impact/Situatedness"}</Typography>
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
              <PreviewUniquenessImpactTEIATC
                formData={previewData?.uniquenessImpact}
              />
            </Box>
          </AccordionDetails>
        </Accordion>
      </Box>
    </Box>
  );
};

export default PreviewQAFTEIATC;
