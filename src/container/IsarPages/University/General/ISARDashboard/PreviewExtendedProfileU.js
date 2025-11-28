import React, { useEffect, useState } from "react";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import { useTranslation } from "react-i18next";

import NaaCLoader from "@/components/NaaCLoader";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import { getExtendedProfile } from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { PreviewFile } from "@/lib/axiosApiServices";

import { API_VARIANT_TYPE, LOCAL_YEAR_DATA } from "@/utils/constant";

const PreviewExtendedProfileU = () => {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const { userInfo, instituteData } = useAuth();
  const InstId = userInfo?.instituteId;
  const yearsData =
    instituteData?.eligibleAcademicYears?.length > 0
      ? instituteData?.eligibleAcademicYears
      : LOCAL_YEAR_DATA;

  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(false);

  const [isPreviewing, setIsPreviewing] = useState(false);

  const [expanded, setExpanded] = useState("panel1");

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const formatDisplayValue = (value, fieldType) => {
    if (value === null || value === undefined || value === "") return "N/A";
    if (fieldType === "file") {
      const handlePreview = async (e) => {
        e.preventDefault();
        setIsPreviewing(true);

        try {
          const mediaId = String(value);

          if (!mediaId) {
            alert("Invalid file reference.");
            return;
          }

          const result = await PreviewFile(mediaId);
          if (result instanceof Blob) {
            const blobUrl = URL.createObjectURL(result);
            window.open(blobUrl, "_blank", "noopener,noreferrer");
          } else {
            alert("File not available for preview.");
          }
        } catch (err) {
          alert("Failed to preview file.");
        } finally {
          setIsPreviewing(false);
        }
      };

      return (
        <React.Fragment>
          {isPreviewing && <NaaCLoader />}
          <Button
            variant="outlined"
            size="small"
            endIcon={<OpenInNewIcon />}
            onClick={handlePreview}
            loading={isPreviewing}
          >
            {t("View_File")}
          </Button>
        </React.Fragment>
      );
    }
  };

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchExtendedProfile();
    }
  }, [InstId]);

  const fetchExtendedProfile = () => {
    setLoading(true);
    getExtendedProfile(InstId, API_VARIANT_TYPE?.UNIVERSITY)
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
            // sx={{
            //   backgroundColor: (theme) => `${theme.palette.grey.A100}`,
            //   color: (theme) => `${theme.palette.common.black}`,
            //   border: 0.2,
            //   "&:before": { display: "none" },
            //   borderRadius: "12px",
            //   my: 1,
            // }}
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
              aria-controls=""
              id=""
            >
              <Typography variant="body1">
                {t(
                  "1. Number of students on roll year-wise during the last three years"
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
                <TableContainer
                  sx={{
                    border: "1px dashed #BDBDBD",
                    borderRadius: 3,
                    padding: 2,
                    backgroundColor: "#F6F6F6",
                  }}
                >
                  <Table
                    sx={{ minWidth: 650 }}
                    size="small"
                    aria-label="a dense table"
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell>{t("Academic Years")}</TableCell>
                        {/* <TableCell align="right">{t("Year-1")}</TableCell>
                      <TableCell align="right">{t("Year-2")}</TableCell>
                      <TableCell align="right">{t("Year-3")}</TableCell> */}
                        {yearsData?.map((label, index) => (
                          <TableCell key={index} align="right">
                            {t(label)}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell component="th" scope="row">
                          {t("Number of students")}
                        </TableCell>
                        <TableCell align="right">
                          {previewData.lastThreeYearStudentsCountYear1}
                        </TableCell>
                        <TableCell align="right">
                          {previewData.lastThreeYearStudentsCountYear2}
                        </TableCell>
                        <TableCell align="right">
                          {previewData.lastThreeYearStudentsCountYear3}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
                <Typography variant="body2" mt={1.5}>
                  {t("Supporting Document")}:{" "}
                  {formatDisplayValue(
                    previewData.lastThreeYearStudentCountSupportingDocuments[0]
                      ?.fileId,
                    "file"
                  )}
                </Typography>
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel2"}
            onChange={handleChange("panel2")}
            // sx={{
            //   backgroundColor: (theme) => `${theme.palette.grey.A100}`,
            //   color: (theme) => `${theme.palette.common.black}`,
            //   border: 0.2,
            //   "&:before": { display: "none" },
            //   borderRadius: "12px",
            //   my: 1,
            // }}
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
              aria-controls=""
              id=""
            >
              <Typography variant="body1">
                {t(
                  "2. Number of full-time teachers on rolls year-wise during the last three years"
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
                <TableContainer
                  sx={{
                    border: "1px dashed #BDBDBD",
                    borderRadius: 3,
                    padding: 2,
                    backgroundColor: "#F6F6F6",
                  }}
                >
                  <Table
                    sx={{ minWidth: 650 }}
                    size="small"
                    aria-label="a dense table"
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell>{t("Academic Years")}</TableCell>
                        {/* <TableCell align="right">{t("Year-1")}</TableCell>
                      <TableCell align="right">{t("Year-2")}</TableCell>
                      <TableCell align="right">{t("Year-3")}</TableCell> */}
                        {yearsData?.map((label, index) => (
                          <TableCell key={index} align="right">
                            {t(label)}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell component="th" scope="row">
                          {t("Number of full-time teachers")}
                        </TableCell>
                        <TableCell align="right">
                          {previewData.lastThreeYearTeachersCountYear1}
                        </TableCell>
                        <TableCell align="right">
                          {previewData.lastThreeYearTeachersCountYear2}
                        </TableCell>
                        <TableCell align="right">
                          {previewData.lastThreeYearTeachersCountYear3}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
                <Typography variant="body2" mt={1.5}>
                  {t("Supporting Document")}:{" "}
                  {formatDisplayValue(
                    previewData.lastThreeYearTeachersCountSupportingDocuments[0]
                      ?.fileId,
                    "file"
                  )}
                </Typography>
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel3"}
            onChange={handleChange("panel3")}
            // sx={{
            //   backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            //   color: (theme) => ` ${theme.palette.common.black}`,
            //   border: 0.2,
            //   "&:before": { display: "none" },
            //   borderRadius: "12px",
            //   my: 1,
            // }}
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
              aria-controls=""
              id=""
            >
              <Typography variant="body1">
                {t(
                  "3. Number of full-time teachers on rolls (without repeat count) during the last three years"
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
                <Typography variant="body1">
                  {t("Number of full-time teachers")}:{" "}
                  {previewData.lastThreeYearTeachersWithoutRepeatCount}
                </Typography>
                <Typography variant="body2" mt={1.5}>
                  {t("Supporting Document")}:{" "}
                  {formatDisplayValue(
                    previewData
                      .lastThreeYearTeachersWithoutRepeatCountSupportingDocuments[0]
                      ?.fileId,
                    "file"
                  )}
                </Typography>
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel4"}
            onChange={handleChange("panel4")}
            // sx={{
            //   backgroundColor: (theme) => ` ${theme.palette.grey.A100}`,
            //   color: (theme) => ` ${theme.palette.common.black}`,
            //   border: 0.2,
            //   "&:before": { display: "none" },
            //   borderRadius: "12px",
            //   my: 1,
            // }}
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
              aria-controls=""
              id=""
            >
              <Typography variant="body1">
                {t(
                  "4. Number of courses (without repeat count) across all the programmes during the last three years."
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
                <Typography variant="body1">
                  {t("Number of courses")}:{" "}
                  {previewData.numberOfCoursesWithoutRepeatCount}
                </Typography>
                <Typography variant="body2" mt={1.5}>
                  {t("Supporting Document")}:{" "}
                  {formatDisplayValue(
                    previewData
                      .numberOfCoursesWithoutRepeatCountSupportingDocuments[0]
                      ?.fileId,
                    "file"
                  )}
                </Typography>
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

export default PreviewExtendedProfileU;
