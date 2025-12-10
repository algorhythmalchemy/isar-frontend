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

const PreviewCurriculumCEAFC = ({ formData }) => {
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
      {/* 1.1 Academic Enrichment */}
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
              {"1.1 Academic Enrichment"}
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
                      "1.1.1 Number of non-credit (Value-added courses outside the curriculum) courses offered during the last three years."
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.academicEnrichment?.nonCreditCoursesCount || "0"}
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Document"}:
                    </Typography>
                    {renderDocuments(
                      formData?.academicEnrichment?.supportingDocuments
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
                    {"1.1.2 Number of certificate courses with community focus"}
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.academicEnrichment?.communityCourses
                      ?.communityCoursesCount || "0"}
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Document"}:
                    </Typography>
                    {renderDocuments(
                      formData?.academicEnrichment?.communityCourses
                        ?.supportingDocuments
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
                      "1.1.3 Does the institution encourage non credited projects on community issues?"
                    }
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {"Answer"}:{" "}
                    {renderYesNo(
                      formData?.academicEnrichment?.nonCreditedProjects
                        ?.hasNonCreditCommunityProjects
                    )}
                  </Typography>
                  {formData?.academicEnrichment?.nonCreditedProjects
                    ?.hasNonCreditCommunityProjects && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {"Supporting Documents"}:
                      </Typography>
                      {renderDocuments(
                        formData?.academicEnrichment?.nonCreditedProjects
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

      {/* 1.2 Indian Knowledge System */}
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
              {"1.2 Indian Knowledge System"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "1.2.1 The promotion of Indian Knowledge System (IKS) is through"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.indianKnowledgeSystem?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Document"}:
              </Typography>
              {renderDocuments(
                formData?.indianKnowledgeSystem?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 1.3 Feedback to the affiliating University */}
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
              {"1.3 Feedback to the affiliating University"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "1.3.1 Institution obtains feedback on the curriculum from the following stakeholders, and comprehensive feedback is submitted to the University"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.feedbackToAffiliatingUniversity?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Document"}:
              </Typography>
              {renderDocuments(
                formData?.feedbackToAffiliatingUniversity?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewCurriculumCEAFC;
