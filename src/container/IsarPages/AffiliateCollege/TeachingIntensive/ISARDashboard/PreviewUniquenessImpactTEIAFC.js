import React, { useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import { useTranslation } from "react-i18next";

import NaaCLoader from "@/components/NaaCLoader";

import { PreviewFile } from "@/lib/axiosApiServices";

const PreviewUniquenessImpactTEIAFC = ({ formData }) => {
  const { t } = useTranslation();
  const [isPreviewing, setIsPreviewing] = useState(false);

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
    <React.Fragment>
      {formData?.reportAttributeType === "institutional" && (
        <Grid container direction="column" spacing={2}>
          {/* Institutional - Part: A */}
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
                  {t("Part: A")}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t("1. Title")}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryA?.title}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t("2. A brief note on the institution’s uniqueness")}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryA?.briefNote}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "3. Context of Uniqueness – explain the rationale, institutional opportunities and other related aspects"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryA?.contextOrLimitations}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "4. Describe how this uniqueness was conceptualised and integrated with the institutional vision and plan"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryA?.conceptualization}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t("5. Period of implementation")}
                      </Typography>
                      <Grid container spacing={1} alignItems="center">
                        {/* Start Date */}
                        <Grid size={{ xs: 12 }}>
                          <Typography variant="subtitle1">
                            {t("Start Date")}:{" "}
                            {formData?.entryA?.implementationPeriodFrom}
                          </Typography>
                        </Grid>

                        {/* End Date */}
                        <Grid size={{ xs: 12 }}>
                          <Typography variant="subtitle1">
                            {t("End Date")}:{" "}
                            {formData?.entryA?.implementationPeriodTo}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {t("Supporting Document")}:
                  </Typography>
                  {renderDocuments(formData?.entryA?.supportingDocuments)}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Institutional - Part: B */}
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
                  {t("Part: B")}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "1. Stakeholders identified/impacted by the initiative taken (indicate the relevance of the stakeholders for the chosen initiative)"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.stakeholderOrSituatedness}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "2. Identified areas of focus for improving the stakeholder’s taken"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.areasToImproveOrStakeholders}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "3. Specific steps taken to identify and validate the activities taken up under the unique initiatives"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.stepsTaken}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "4. Resources committed or required including finance, people, etc. for this initiative"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.resources}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "5. Communication strategy adopted for involving external and internal stakeholders"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.communication}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "6. Collaboration with Govt./industry/community /NGOs, etc. if any"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.collaboration}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "7. Challenges faced, if any and strategies adopted to overcome them"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.challenges}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {t("Supporting Document")}:
                  </Typography>
                  {renderDocuments(formData?.entryB?.supportingDocuments)}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Institutional - Part: C */}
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
                  {t("Part: C")}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "1. Sample success stories of individuals who were impacted (provide one-page signed sample testimonials with contact details)"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.successStoriesOrImprovements}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t("2. Plan for sustaining the initiative")}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.plan}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "3. Impact of the initiative on the institution in areas such as image and branding, attracting more students, campus placements, getting contributions, financial incentives, etc."
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.impactOrInterventions}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "4. Comment on the potential replicability of the initiative"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.commentOrConcerns}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "5. Names and contact details of 3 referees (including the collaborators, if any) for validating the claims made during the assessment"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.details}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {t("Supporting Document")}:
                  </Typography>
                  {renderDocuments(formData?.entryC?.supportingDocuments)}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {formData?.reportAttributeType === "situatedness" && (
        <Grid container direction="column" spacing={2}>
          {/* Situatedness - Part: A */}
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
                  {/* {t("Part: A")} */}
                  {`${t("Part")} ${t("A")}`}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t("1. Title")}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryA?.title}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "2. Brief description of the challenges faced for the progress of the institution"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryA?.briefNote}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "3. Limitations posed by Situatedness affecting specific aspects related to the growth of the institution"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryA?.contextOrLimitations}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {t("Supporting Document")}:
                  </Typography>
                  {renderDocuments(formData?.entryA?.supportingDocuments)}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Situatedness - Part: B */}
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
                  {t("Part: B")}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "1. Identified areas of focus for overcoming the challenges faced due to Situatedness"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.areasToImproveOrStakeholders}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "2. Stakeholders identified/impacted by Situatedness (indicate the relevance of the stakeholders impacted by the challenge)"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.stakeholderOrSituatedness}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "3. Specific steps taken to identify and validate the activities taken /to be taken to address the challenges"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.stepsTaken}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "4. Potential collaboration with Govt./industry/community /NGOs, etc."
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.communication}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "5. Resources committed or required such as finance, people, etc. for overcoming the challenges"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.collaboration}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "6. Communication strategy adopted for involving external and internal stakeholders"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryB?.resources}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {t("Supporting Document")}:
                  </Typography>
                  {renderDocuments(formData?.entryB?.supportingDocuments)}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Situatedness - Part: C */}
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
                  {t("Part: C")}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "1. Improvements achieved/ envisaged through the proposed activity for overcoming the challenges"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.successStoriesOrImprovements}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "2. Plan for sustaining the intervention to overcome the challenges in a defined period of time"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.plan}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "3. Trajectory of the initiative /intervention which is likely to strengthen the institution"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.impactOrInterventions}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "4. Comment on the potential replicability of the initiative, if applicable"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.commentOrConcerns}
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
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        color="primary"
                      >
                        {t(
                          "5. Names and contact details of 3 referees (including the collaborators, if any) for validating the claims made during the assessment"
                        )}
                      </Typography>
                      <Typography variant="subtitle1" gutterBottom>
                        {formData?.entryC?.details}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={{ mt: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    {t("Supporting Document")}:
                  </Typography>
                  {renderDocuments(formData?.entryC?.supportingDocuments)}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </React.Fragment>
  );
};

export default PreviewUniquenessImpactTEIAFC;
