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

import NaaCLoader from "@/components/NaaCLoader";

import { useAuth } from "@/context/AuthContext";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import { PreviewFile } from "@/lib/axiosApiServices";

import { LOCAL_YEAR_DATA } from "@/utils/constant";

const PreviewSustainabilityOutcomesCEU = ({ formData }) => {
  const { instituteData } = useAuth();
  const yearsData =
    instituteData?.eligibleAcademicYears?.length > 0
      ? instituteData?.eligibleAcademicYears
      : LOCAL_YEAR_DATA;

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
      {/* 10.1 Community Activities/Promotion of SDGs */}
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
              {"10.1 Community Activities/Promotion of SDGs"}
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
                      "10.1.1 Percentage of student’s participation in community activities during the last three years"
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
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {
                      "10.1.1.1 Number of activities conducted by NSS/NCC and/or other recognized bodies for community engagement year-wise during the last three years"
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
                          <TableCell>{"Academic Year"}</TableCell>
                          {yearsData?.map((label, index) => (
                            <TableCell key={index} align="right">
                              {label}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>
                            {
                              "Number of activities conducted by NSS/NCC and/or other recognized bodies for community engagement"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities?.nssNccActivities
                                ?.activitiesConducted?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities?.nssNccActivities
                                ?.activitiesConducted?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities?.nssNccActivities
                                ?.activitiesConducted?.year3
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
                    {
                      "10.1.1.2 Number of students who participated in activities conducted by NSS/NCC and/or other recognized bodies for community engagement year-wise during the last three years"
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
                          <TableCell>{"Academic Year"}</TableCell>
                          {yearsData?.map((label, index) => (
                            <TableCell key={index} align="right">
                              {label}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>
                            {
                              "Number of students who participated in activities conducted by NSS/NCC and/or other recognized bodies for community engagement"
                            }
                          </TableCell>

                          <TableCell align="right">
                            {
                              formData?.communityActivities?.nssNccActivities
                                ?.studentsParticipated?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities?.nssNccActivities
                                ?.studentsParticipated?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities?.nssNccActivities
                                ?.studentsParticipated?.year3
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
                    {
                      "10.1.2 Percentage of community activities conducted in collaboration with industry/NGOs/ professional bodies during the last three years"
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
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {
                      "10.1.2.1 Total number of community engagement activities conducted year-wise during the last three years"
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
                          <TableCell>{"Academic Year"}</TableCell>
                          {yearsData?.map((label, index) => (
                            <TableCell key={index} align="right">
                              {label}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>
                            {
                              "Total number of community engagement activities conducted"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities
                                ?.collaborationActivities
                                ?.totalCommunityActivities?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities
                                ?.collaborationActivities
                                ?.totalCommunityActivities?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities
                                ?.collaborationActivities
                                ?.totalCommunityActivities?.year3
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
                    {
                      "10.1.2.2 Number of activities conducted in collaboration with industry/NGOs/ professional bodies for community engagement year-wise during the last three years"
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
                          <TableCell>{"Academic Year"}</TableCell>
                          {yearsData?.map((label, index) => (
                            <TableCell key={index} align="right">
                              {label}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>
                            {
                              "Number of activities conducted in collaboration with industry/NGOs/ professional bodies for community engagement"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities
                                ?.collaborationActivities
                                ?.collaborationActivitiesConducted?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities
                                ?.collaborationActivities
                                ?.collaborationActivitiesConducted?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.communityActivities
                                ?.collaborationActivities
                                ?.collaborationActivitiesConducted?.year3
                            }
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.communityActivities?.supportingDocuments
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
                      "10.1.3 Initiatives taken by the HEI to improve community environmental quality"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.communityActivities?.communityEnvironmentalQuality
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.communityActivities
                        ?.communityEnvironmentalQuality?.supportingDocuments,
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
                      "10.1.4 HEI’s intervention led to green livelihood opportunities in the community"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.communityActivities?.livelihoodOppurtunities
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.communityActivities?.livelihoodOppurtunities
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
                      "10.1.5 Economic benefits to community members as a result of sustainability programs"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.communityActivities?.economicBenefits
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.communityActivities?.economicBenefits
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
                      "10.1.6 Has the HEI influenced local policy or governance by working with panchayats or municipalities on sustainability planning?"
                    }
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {"Answer"}:{" "}
                    {renderYesNo(
                      formData?.communityActivities?.localPolicyInfluence
                        ?.hasInfluenced
                    )}
                  </Typography>
                  {formData?.communityActivities?.localPolicyInfluence
                    ?.hasInfluenced && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {"Supporting Documents"}:
                      </Typography>
                      {renderDocuments(
                        formData?.communityActivities?.localPolicyInfluence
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

      {/* 10.2 Water Conservation and Waste Management */}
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
              {"10.2 Water Conservation and Waste Management"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "10.2.1 The institution effectively implements measures to conserve resources and manage waste through"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.waterAndWasteManagement?.supportingDocuments,
              true
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.waterAndWasteManagement?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 10.3 Progressing towards Net Zero */}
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
              {"10.3 Progressing towards Net Zero"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "10.3.1 The facilities for alternate sources of energy and energy conservation measures in the institution includes"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.netZeroProgression?.supportingDocuments,
              true
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.netZeroProgression?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 10.4 Green Audits and Initiatives */}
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
              {"10.4 Green Audits and Initiatives"}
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
                      "10.4.1 Environmental Quality of the institution and its surrounding is regularly monitored by"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.greenAudits?.supportingDocuments,
                    true
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.greenAudits?.supportingDocuments,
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
                      "10.4.2 Number of local schools, local firm, or households replicated any green models demonstrated by the HEI?"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.greenAudits?.replicatedGreenModels
                      ?.noOfReplications || "0"}
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.greenAudits?.replicatedGreenModels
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

export default PreviewSustainabilityOutcomesCEU;
