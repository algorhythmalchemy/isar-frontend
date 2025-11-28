import React, { useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import { useTranslation } from "react-i18next";

import NaaCLoader from "@/components/NaaCLoader";

import { useAuth } from "@/context/AuthContext";

import { PreviewFile } from "@/lib/axiosApiServices";

import { LOCAL_YEAR_DATA } from "@/utils/constant";

const PreviewLearningAndTeachingU = ({ formData }) => {
  const { t } = useTranslation();
  const { instituteData } = useAuth();
  const yearsData =
    instituteData?.eligibleAcademicYears?.length > 0
      ? instituteData?.eligibleAcademicYears
      : LOCAL_YEAR_DATA;

  const [isPreviewing, setIsPreviewing] = useState(false);

  const renderSelectedOptions = (documents) => {
    if (!documents || documents.length === 0) return "None selected";
    const selectedOptions = documents.map((doc) => doc.purpose);
    return (
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
        {selectedOptions.map((option, index) => (
          <Chip
            key={index}
            label={option}
            variant="outlined"
            color="primary"
            onClick={() => {}}
          />
        ))}
      </Box>
    );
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
        <>
          {isPreviewing && <NaaCLoader />}
          <Button
            variant="outlined"
            size="small"
            endIcon={<OpenInNewIcon />}
            onClick={handlePreview}
            disabled={isPreviewing}
          >
            {t("View_File")}
          </Button>
        </>
      );
    }
  };

  const renderDocuments = (documents, showPurpose = false) => {
    if (!documents || documents.length === 0) return "No documents uploaded";
    return documents.map((doc, index) => (
      <Box key={index} sx={showPurpose ? { mb: 1 } : {}}>
        {showPurpose && (
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {doc.purpose}:
          </Typography>
        )}
        {formatDisplayValue(doc.fileId, "file")}
      </Box>
    ));
  };

  return (
    <Grid container direction="column" spacing={2}>
      {/* 5.1 Pedagogical Approaches */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{
            p: 0,
            borderRadius: 3,
            border: "1px dashed #BDBDBD",
            borderRadius: 3,
            backgroundColor: "#F6F6F6",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {t("5.1 Pedagogical Approaches")}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t("Teaching-learning strategies include")}
            </Typography>
            {renderSelectedOptions(
              formData?.pedagogicalApproaches?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {t("Supporting Documents")}:
              </Typography>
              {renderDocuments(
                formData?.pedagogicalApproaches?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.2 Learning Management System */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{
            p: 0,
            borderRadius: 3,
            border: "1px dashed #BDBDBD",
            borderRadius: 3,
            backgroundColor: "#F6F6F6",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {t("5.2 Learning Management System")}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t(
                "Effective use of the Institution’s LMS is reflected through the following:"
              )}
            </Typography>
            {renderSelectedOptions(
              formData?.learningManagementSystem?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {t("Supporting Documents")}:
              </Typography>
              {renderDocuments(
                formData?.learningManagementSystem?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.3 Industry -Academia Linkage */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{
            p: 0,
            borderRadius: 3,
            border: "1px dashed #BDBDBD",
            borderRadius: 3,
            backgroundColor: "#F6F6F6",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {t("5.3 Industry -Academia Linkage")}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t(
                "Nature of industry-academia collaborations and activities including the following:"
              )}
            </Typography>
            {renderSelectedOptions(
              formData?.industryAcademiaLinkage?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {t("Supporting Documents")}:
              </Typography>
              {renderDocuments(
                formData?.industryAcademiaLinkage?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.4 Assessment Components */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{
            p: 0,
            borderRadius: 3,
            border: "1px dashed #BDBDBD",
            borderRadius: 3,
            backgroundColor: "#F6F6F6",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {t("5.4 Assessment Components")}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t("The Continuous Evaluation system involves the following:")}
            </Typography>
            {renderSelectedOptions(
              formData?.assessmentComponents?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {t("Supporting Documents")}:
              </Typography>
              {renderDocuments(
                formData?.assessmentComponents?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.5 Catering to Learning Diversity */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{
            p: 0,
            borderRadius: 3,
            border: "1px dashed #BDBDBD",
            borderRadius: 3,
            backgroundColor: "#F6F6F6",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {t("5.5 Catering to Learning Diversity")}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t("Support for Differential Learning includes:")}
            </Typography>
            {renderSelectedOptions(
              formData?.learningDiversitySupport?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {t("Supporting Documents")}:
              </Typography>
              {renderDocuments(
                formData?.learningDiversitySupport?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.6 Academic Grievances Redressal */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{
            p: 0,
            borderRadius: 3,
            border: "1px dashed #BDBDBD",
            borderRadius: 3,
            backgroundColor: "#F6F6F6",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {t("5.6 Academic Grievances Redressal")}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {t("Academic-related grievance redressal includes:")}
            </Typography>
            {renderSelectedOptions(
              formData?.academicGrievanceRedressal?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {t("Supporting Documents")}:
              </Typography>
              {renderDocuments(
                formData?.academicGrievanceRedressal?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.7 Adherence to Academic Calendar */}
      <Grid size={{ xs: 12 }}>
        <Card
          variant="outlined"
          sx={{
            p: 0,
            borderRadius: 3,
            border: "1px dashed #BDBDBD",
            borderRadius: 3,
            backgroundColor: "#F6F6F6",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {t("5.7 Adherence to Academic Calendar")}
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "#fff",
                    borderRadius: 3,
                    border: "1px solid #BDBDBD",
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {t(
                      "5.7.1 Average number of teaching days during the last three years"
                    )}
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.academicCalendarAdherence?.averageTeachingDays?.toFixed(
                      2
                    ) || "0"}
                    %
                  </Typography> */}
                </Box>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "#fff",
                    borderRadius: 3,
                    border: "1px solid #BDBDBD",
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {t(
                      "5.7.1.1 Number of teaching days year-wise during the last three years"
                    )}
                  </Typography>
                  <TableContainer
                    sx={{
                      border: "1px dashed #BDBDBD",
                      borderRadius: 3,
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
                          <TableCell>{t("Academic Year")}</TableCell>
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
                          <TableCell>
                            {t("Number of teaching days in a academic year")}
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence?.teachingDays
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence?.teachingDays
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence?.teachingDays
                                ?.year3
                            }
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "#fff",
                    borderRadius: 3,
                    border: "1px solid #BDBDBD",
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {t(
                      "5.7.2 Average number of days from the date of last semester-end/ year-end examination till the last date of declaration of results during the last three years"
                    )}
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.academicCalendarAdherence?.examToResultAvg?.toFixed(
                      2
                    ) || "0"}
                    %
                  </Typography> */}
                </Box>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "#fff",
                    borderRadius: 3,
                    border: "1px solid #BDBDBD",
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {t(
                      "5.7.2.1 Number of days from the date of last semester-end/ year-end examination till the last date declaration of results year-wise during the last three years"
                    )}
                  </Typography>
                  <TableContainer
                    sx={{
                      border: "1px dashed #BDBDBD",
                      borderRadius: 3,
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
                          <TableCell>{t("Academic Year")}</TableCell>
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
                          <TableCell>{t("Number of days")}</TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence
                                ?.examToResultDays?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence
                                ?.examToResultDays?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence
                                ?.examToResultDays?.year3
                            }
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "#fff",
                    borderRadius: 3,
                    border: "1px solid #BDBDBD",
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {t(
                      "5.7.3 Average number of days taken from declaration of results to handing over the degree certificate to the student during the last three years"
                    )}
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.academicCalendarAdherence?.resultToDegreeAvg?.toFixed(
                      2
                    ) || "0"}
                    %
                  </Typography> */}
                </Box>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "#fff",
                    borderRadius: 3,
                    border: "1px solid #BDBDBD",
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {t(
                      "5.7.3.1. Number of days taken from declaration of results to handing over the degree certificate to the student's year-wise during the last three years"
                    )}
                  </Typography>
                  <TableContainer
                    sx={{
                      border: "1px dashed #BDBDBD",
                      borderRadius: 3,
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
                          <TableCell>{t("Academic Year")}</TableCell>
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
                          <TableCell>{t("Number of days")}</TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence
                                ?.resultToDegreeDays?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence
                                ?.resultToDegreeDays?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.academicCalendarAdherence
                                ?.resultToDegreeDays?.year3
                            }
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {t("Supporting Documents")}:
              </Typography>
              {renderDocuments(
                formData?.academicCalendarAdherence?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewLearningAndTeachingU;
