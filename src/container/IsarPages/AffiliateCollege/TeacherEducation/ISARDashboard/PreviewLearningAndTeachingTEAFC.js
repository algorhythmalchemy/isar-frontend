import React, { useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import NaaCLoader from "@/components/NaaCLoader";

import { useAuth } from "@/context/AuthContext";

import { PreviewFile } from "@/lib/axiosApiServices";

import { LOCAL_YEAR_DATA } from "@/utils/constant";

const PreviewLearningAndTeachingTEAFC = ({ formData }) => {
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
            {"View File"}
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
              {"5.1 Pedagogical Approaches"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {"5.1.1 Student centered Teaching-learning strategies include"}
            </Typography>
            {renderSelectedOptions(
              formData?.pedagogicalApproachesDto?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.pedagogicalApproachesDto?.supportingDocuments,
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
              {"5.2 Learning Management System"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "5.2.1 Effective use of the Institution’s LMS is reflected through the following"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.learningManagementSystemDto?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.learningManagementSystemDto?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.3 Catering to Learning Diversity */}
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
              {"5.3 Catering to Learning Diversity"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "5.3.1 Mechanisms are in place to honour and address student diversities"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.learningDiversitySupportDto?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.learningDiversitySupportDto?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.4 Internal Assessment */}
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
              {"5.4 Internal Assessment"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "5.4.1 Mechanisms of internal assessment is transparent robust and time bound; Institution adopts the following in internal evaluation"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.internalAssessmentDto?.supportingDocumentDtos
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.internalAssessmentDto?.supportingDocumentDtos,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.5 Field-Engagement / Internship: pre, during and post */}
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
              {"5.5 Field-Engagement / Internship: pre, during and post"}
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
                    {
                      "5.5.1 Students go through a set of activities before during and after school- based skill development including practice teaching, field engagement, practical modules and internship which encompasses certain significant skills and competencies such as"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.fieldEngagementDto?.preInternshipActivities
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.fieldEngagementDto?.preInternshipActivities
                        ?.supportingDocuments,
                      true
                    )}
                  </Box>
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
                    {
                      "5.5.2 Internship programme is systematically planned with necessary preparedness"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.fieldEngagementDto?.internshipPlanning
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.fieldEngagementDto?.internshipPlanning
                        ?.supportingDocuments,
                      true
                    )}
                  </Box>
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
                    {
                      "5.5.3 Range of internee engagement during internship consists of"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.fieldEngagementDto?.interneeEngagement
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.fieldEngagementDto?.interneeEngagement
                        ?.supportingDocuments,
                      true
                    )}
                  </Box>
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
                    {
                      "5.5.4 Performance of students during internship is  Sample time-table assessed by the institution in terms of observations prepared by of different persons such as"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.fieldEngagementDto
                      ?.internshipPerformanceAssessment?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.fieldEngagementDto
                        ?.internshipPerformanceAssessment?.supportingDocuments,
                      true
                    )}
                  </Box>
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
                    {
                      "5.5.5 Comprehensive appraisal of interns’ by each of the performance is in place. The criteria used for selected persons assessment include"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.fieldEngagementDto?.comprehensiveInternAppraisal
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.fieldEngagementDto?.comprehensiveInternAppraisal
                        ?.supportingDocuments,
                      true
                    )}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.6 */}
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
              {
                "5.6 Capacity Building and Skill Enhancement A range of capacity building and skill enhancement initiatives are undertaken by the institution such as"
              }
            </Typography>
            {/* <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "5.4.1 Mechanisms of internal assessment is transparent robust and time bound; Institution adopts the following in internal evaluation"
              }
            </Typography> */}
            {renderSelectedOptions(
              formData?.capacityBuildingAndSkillEnhancementDto
                ?.supportingDocumentDtos
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.capacityBuildingAndSkillEnhancementDto
                  ?.supportingDocumentDtos,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewLearningAndTeachingTEAFC;
