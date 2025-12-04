import React, { useEffect, useState } from "react";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import parse from "html-react-parser";
import { useTranslation } from "react-i18next";

import NaaCLoader from "@/components/NaaCLoader";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import { getExecutiveSummary } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";

const PreviewExecutiveSummaryTEIAFC = () => {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(false);

  const [expanded, setExpanded] = useState("panel1");

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchExecutiveSummary();
    }
  }, [InstId]);

  const fetchExecutiveSummary = () => {
    setLoading(true);
    getExecutiveSummary(InstId, API_VARIANT_TYPE?.TEI_COLLEGE)
      .then((res) => {
        if (res) {
          setPreviewData(res);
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
      {previewData ? (
        <Box>
          <Accordion
            expanded={expanded === "panel1"}
            onChange={handleChange("panel1")}
            sx={{
              "&:before": { display: "none" },
              boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
              borderRadius: 2,
              mb: 1,
              p: 0.3,
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="vision-mission-history-content"
              id="vision-mission-history-header"
            >
              <Typography variant="body1">
                {t(
                  "1. State the Vision, Mission, and History of the institution"
                )}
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
                {parse(previewData.visionMissionHistory)}
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel2"}
            onChange={handleChange("panel2")}
            sx={{
              "&:before": { display: "none" },
              boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
              borderRadius: 2,
              mb: 1,
              p: 0.3,
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="achievement-research-development-content"
              id="achievement-research-development-header"
            >
              <Typography variant="body1">
                {t(
                  "2. Major achievements in academics, research and development, community engagements etc."
                )}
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
                {parse(previewData.achievementResearchDevelopment)}
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel3"}
            onChange={handleChange("panel3")}
            sx={{
              "&:before": { display: "none" },
              boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
              borderRadius: 2,
              mb: 1,
              p: 0.3,
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="swoc-content"
              id="swoc-header"
            >
              <Typography variant="body1">
                {t(
                  "3. Strengths Weaknesses Opportunities and Challenges (SWOC) of the Institution"
                )}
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
                {parse(previewData.strengthWeaknessOpportunitiesChallenges)}
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel4"}
            onChange={handleChange("panel4")}
            sx={{
              "&:before": { display: "none" },
              boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
              borderRadius: 2,
              mb: 1,
              p: 0.3,
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="future-strategic-initiatives-content"
              id="future-strategic-initiatives-header"
            >
              <Typography variant="body1">
                {t("4. Future strategic initiatives")}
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
                {parse(previewData.futureStrategicInititives)}
              </Box>
            </AccordionDetails>
          </Accordion>
        </Box>
      ) : (
        <Typography variant="body1">{t("No data available")}</Typography>
      )}
    </Box>
  );
};

export default PreviewExecutiveSummaryTEIAFC;
