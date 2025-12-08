import React, { useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import NaaCLoader from "@/components/NaaCLoader";

import { PreviewFile } from "@/lib/axiosApiServices";

const PreviewExtendedCurricularHSU = ({ formData }) => {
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

  const renderYesNo = (value) => {
    if (value === true || value === "true") return "Yes";
    if (value === false || value === "false") return "No";
    return "Not Specified";
  };

  return (
    <Grid container direction="column" spacing={2}>
      {/* 6.1 Domain-related Clubs and Activities */}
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
              {"6.1 Domain-related Clubs and Activities"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {"6.1.1 Institution has established domain-related clubs"}
            </Typography>
            {renderSelectedOptions(
              formData?.domainRelatedEngagements?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.domainRelatedEngagements?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 6.2 Cultural Clubs, Activities and Festivals */}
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
              {"6.2 Cultural Clubs, Activities and Festivals"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {"6.2.1 Institution has established cultural clubs,"}
            </Typography>
            {renderSelectedOptions(
              formData?.culturalEngagements?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.culturalEngagements?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 6.3 Mental Well-being Clubs and Activities */}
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
              {"6.3 Mental Well-being Clubs and Activities"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "6.3.1 Clubs and activities involved in promoting mental well-being of students/faculty/staff"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.mentalWellbeing?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.mentalWellbeing?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 6.4 Value Education */}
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
              {"6.4 Value Education"}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {
                "Activities which focus on inculcating values, ethics, morals, etc., during the last three years."
              }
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
                      "6.4.1 Number of courses on Value Education (credit/non-credit) during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.valueEducation?.coursesCount || "0"}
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "6.4.2 Number of lectures/seminars on Value Education during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.valueEducation?.lecturesSeminarsCount || "0"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(formData?.valueEducation?.supportingDocuments)}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 6.5 Sports Clubs/Teams and Activities */}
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
              {"6.5 Sports Clubs/Teams and Activities"}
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
                      "6.5.1 Percentage of students who participated in sports events organized by other institutions at the State, Regional and National levels during the last three years"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.sportsParticipation?.percentageOfStudentParticipated?.toFixed(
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "6.5.1.1 Number of students who participated in sports events organized by other institutions at the State, Regional and National levels year-wise during the last three years"
                    }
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
                          <TableCell>{"Level"}</TableCell>
                          <TableCell align="right">{"State"}</TableCell>
                          <TableCell align="right">{"Regional"}</TableCell>
                          <TableCell align="right">{"National"}</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>{"Year-1"}</TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.state?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.regional?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.national?.year1
                            }
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>{"Year-2"}</TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.state?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.regional?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.national?.year2
                            }
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>{"Year-3"}</TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.state?.year3
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.regional?.year3
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.sportsParticipation?.participationData
                                ?.national?.year3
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
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.sportsParticipation?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 6.6 Community Focused Activities */}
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
              {"6.6 Community Focused Activities"}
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
                      "6.6.1 Community focused social awareness activities conducted by the institution can be illustrated through"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.communityAndHealth?.communityFocus
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.communityAndHealth?.communityFocus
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
                    {"6.6.2 Health and Hygiene-related activities"}
                  </Typography>
                  {renderSelectedOptions(
                    formData?.communityAndHealth?.healthRelated
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.communityAndHealth?.healthRelated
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
                    {"6.6.3 Adoption of villages (such as UBA)"}
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {"Answer"}:{" "}
                    {renderYesNo(
                      formData?.communityAndHealth?.villageAdopted?.isAdopted
                    )}
                  </Typography>
                  {formData?.communityAndHealth?.villageAdopted?.isAdopted && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {"Supporting Documents"}:
                      </Typography>
                      {renderDocuments(
                        formData?.communityAndHealth?.villageAdopted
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
                      "6.6.4 Counselling services to community/ patients in teaching hospitals in areas of"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.communityAndHealth?.legalAidCamps
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.communityAndHealth?.legalAidCamps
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
    </Grid>
  );
};

export default PreviewExtendedCurricularHSU;
