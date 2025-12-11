import React, { useState } from "react";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import NaaCLoader from "@/components/NaaCLoader";

import { PreviewFile } from "@/lib/axiosApiServices";

const PreviewCurriculumCEATC = ({ formData }) => {
  const [isPreviewing, setIsPreviewing] = useState(false);

  const renderYesNo = (value) => {
    if (value === true || value === "true") return "Yes";
    if (value === false || value === "false") return "No";
    return "Not Specified";
  };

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
          <Typography variant="body2" sx={{ fontWeight: 500 }} gutterBottom>
            {doc.purpose}:
          </Typography>
        )}
        {formatDisplayValue(doc.fileId, "file")}
      </Box>
    ));
  };

  return (
    <Grid container direction="column" spacing={2}>
      {/* 1.1 Outcome-based curriculum */}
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
              {"1.1 Outcome-based curriculum"}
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
                      "1.1.1 Is the Curriculum framework in alignment with Outcome Based Education (OBE) by defining POs, COs & PEOs / PSOs?"
                    }
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {"Answer"}:{" "}
                    {renderYesNo(
                      formData?.outcomeBasedCurriculum?.isObeAligned
                    )}
                  </Typography>
                  {formData?.outcomeBasedCurriculum?.isObeAligned && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {"Supporting Documents"}:
                      </Typography>
                      {renderDocuments(
                        formData?.outcomeBasedCurriculum?.supportingDocuments
                      )}
                    </Box>
                  )}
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
                      "1.1.2 Does the curriculum framework have courses/components in courses with community focus?"
                    }
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {"Answer"}:{" "}
                    {renderYesNo(
                      formData?.outcomeBasedCurriculum?.courseComponents
                        ?.hasCourseComponents
                    )}
                  </Typography>
                  {formData?.outcomeBasedCurriculum?.courseComponents
                    ?.hasCourseComponents && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {"Supporting Documents"}:
                      </Typography>
                      {renderDocuments(
                        formData?.outcomeBasedCurriculum?.courseComponents
                          ?.supportingDocuments
                      )}
                    </Box>
                  )}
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
                      "1.1.3 Does the curriculum have a provision for Field action projects?"
                    }
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {"Answer"}:{" "}
                    {renderYesNo(
                      formData?.outcomeBasedCurriculum?.fieldProject
                        ?.hasProvisionForFieldProject
                    )}
                  </Typography>
                  {formData?.outcomeBasedCurriculum?.fieldProject
                    ?.hasProvisionForFieldProject && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {"Supporting Documents"}:
                      </Typography>
                      {renderDocuments(
                        formData?.outcomeBasedCurriculum?.fieldProject
                          ?.supportingDocuments
                      )}
                    </Box>
                  )}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.2 Stakeholder Participation */}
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
              {"1.2 Stakeholder Participation"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "1.2.1 Inputs on curriculum design received from the following stakeholders were analyzed and incorporated into the curriculum during the last three years"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.stakeholderParticipation?.stakeholderDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.stakeholderParticipation?.stakeholderDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.3 Curriculum Flexibility */}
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
              {"1.3 Curriculum Flexibility"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "1.3.1 Curriculum flexibility is reflected through the following"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.curriculumFlexibility?.flexibilityOptions?.[0]
                ?.documents
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.curriculumFlexibility?.flexibilityOptions?.[0]
                  ?.documents,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.4 Practical and Industry Focus */}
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
              {"1.4 Practical and Industry Focus"}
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
                      "1.4.1 Percentage of courses with emphasis on skill-based training, and/or field work during the last three years"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.practicalAndIndustryFocus?.skillBasedPercentage?.toFixed(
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
                    {
                      "1.4.1.1 Number of courses with emphasis on skill-based training, and/or field work during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.practicalAndIndustryFocus
                      ?.skillBasedCoursesCount || "0"}
                  </Typography>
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
                      "1.4.2 Percentage of programmes with projects / internships, (semester-long, summer, winter, etc.) credited into the curriculum during the latest completed academic year"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.practicalAndIndustryFocus?.programsWithProjectsPercentage?.toFixed(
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
                    {
                      "1.4.2.1 Number of programmes with projects / internships, (semester-long, summer, winter, etc.) credited into the curriculum during the latest completed academic year."
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.practicalAndIndustryFocus
                      ?.programsWithProjectsCount || "0"}
                  </Typography>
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
                      "1.4.2.2 Total number of programmes during the latest completed academic year."
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.practicalAndIndustryFocus?.totalProgramsCount ||
                      "0"}
                  </Typography>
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
                      "1.4.3 Percentage of programmes with Community oriented action research Projects /community immersions credited into the curriculum during the latest completed academic year"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.practicalAndIndustryFocus?.skillBasedPercentage?.toFixed(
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
                    {
                      "1.4.3.1 Number of programmes with Community oriented action research Projects /community immersions credited into the curriculum during the latest completed academic year"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.practicalAndIndustryFocus
                      ?.communityEngagementProgramsCount || "0"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.practicalAndIndustryFocus?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.5 Skill Orientation */}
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
              {"1.5 Skill Orientation"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "1.5.1 Skill-oriented Courses as per NCrF and offered by the institution are aligned with"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.skillOrientation?.frameworkDocuments?.[0]?.documents
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.skillOrientation?.frameworkDocuments?.[0]?.documents,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.6 Indian Knowledge System */}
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
              {"1.6 Indian Knowledge System"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "1.6.1 The promotion of Indian Knowledge System (IKS) is done through"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.indianKnowledgeSystem?.promotionMethodDocuments?.[0]
                ?.documents
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.indianKnowledgeSystem?.promotionMethodDocuments?.[0]
                  ?.documents,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.7 Online and Blended Learning */}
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
              {"1.7 Online and Blended Learning"}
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
                      "1.7.1 Percentage of online courses offered through SWAYAM / SWAYAM Plus and other platforms recognized by the University, and credited into the curriculum during the last three years"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.onlineAndBlendedLearning?.onlineCoursesPercentage?.toFixed(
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
                    {
                      "1.7.2 Number of online courses offered through SWAYAM / SWAYAM Plus and other platforms recognized by the University, and credited into the curriculum during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.onlineAndBlendedLearning?.onlineCoursesCount ||
                      "0"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.onlineAndBlendedLearning?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.8 Curriculum Revision */}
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
              {"1.8 Curriculum Revision"}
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
                      "1.8.1 Percentage of courses introduced or revised vis-a-vis university prescribed curriculum across all programmes during the last three years"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.curriculumRevision?.revisedCoursesPercentage?.toFixed(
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
                    {
                      "1.8.1.1 Number of courses introduced or revised vis-a-vis university prescribed curriculum across all programmes during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.curriculumRevision?.revisedCoursesCount || "0"}
                  </Typography>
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
                      "1.8.2 Percentage of courses introduced or revised with community focus across all programmes during the last three years"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.curriculumRevision?.skillBasedPercentage?.toFixed(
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
                    {
                      "1.8.2.1 Number of courses introduced or revised with community focus across all programmes during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.curriculumRevision
                      ?.revisedWithCommunityCoursesCount || "0"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.curriculumRevision?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewCurriculumCEATC;
