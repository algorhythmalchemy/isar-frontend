import React, { useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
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

import { useAuth } from "@/context/AuthContext";

import { PreviewFile } from "@/lib/axiosApiServices";

import { LOCAL_YEAR_DATA } from "@/utils/constant";

const PreviewResearchAndInnovationMLTU = ({ formData }) => {
  const { instituteData } = useAuth();
  const yearsData =
    instituteData?.eligibleAcademicYears?.length > 0
      ? instituteData?.eligibleAcademicYears
      : LOCAL_YEAR_DATA;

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
      {/* 9.1 External Research Grants */}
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
              {"9.1 External Research Grants"}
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.1.1 Number of externally funded research projects (excluding multidisciplinary) through Government and Non-Government sources such as industry, corporate houses, international bodies (for non-govt. grants not less than Rs. 1 lakh each) during the last three years"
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
                          <TableCell>{"Financial Year"}</TableCell>
                          {yearsData?.map((label, index) => (
                            <TableCell key={index} align="right">
                              {label}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>{"Number of projects"}</TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants?.projectsCount
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants?.projectsCount
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants?.projectsCount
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.1.2 Total grants received from government/non-government sources such as industry, corporate houses, national and international bodies (for non-govt. grants not less than Rs. 1 lakh each) for research project during the last three years"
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
                          <TableCell>{"Financial Year"}</TableCell>
                          {yearsData?.map((label, index) => (
                            <TableCell key={index} align="right">
                              {label}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>{"Grants (INR in Lakhs)"}</TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants?.grantsReceived
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants?.grantsReceived
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants?.grantsReceived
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.1.3 Number of externally funded multidisciplinary research projects received from Government and Non-Government sources such as industry, corporate houses, international bodies"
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
                          <TableCell>{"Financial Year"}</TableCell>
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
                              "multidisciplinary research projects (INR in Lakhs)"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants
                                ?.multiDisciplinaryResearchProjects?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants
                                ?.multiDisciplinaryResearchProjects?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.externalResearchGrants
                                ?.multiDisciplinaryResearchProjects?.year3
                            }
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.externalResearchGrants?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 9.2 Research Publications */}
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
              {"9.2 Research Publications"}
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
                      "9.2.1 Publications per teacher in peer-reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in indexed conference proceedings (external) during the last three years."
                    }
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid size={{ xs: 12 }}>
                      <Box p={1}>
                        <Typography
                          variant="body1"
                          gutterBottom
                          color="text.secondary"
                        >
                          {
                            "9.2.1.1 Total number of publications in peer-reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in indexed conference proceedings (external) during the last three years (excluding multidisciplinary)"
                          }
                        </Typography>
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 600, color: "text.secondary" }}
                        >
                          {formData?.researchPublications
                            ?.journalAndProceedingsCount || "0"}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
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
                      "9.2.2 Number of books published per teacher including Op-Ed articles, Research Reports/ Policy documents /book chapters and/or translated in Bhartiya Bhashas during the last three years"
                    }
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid size={{ xs: 12 }}>
                      <Box p={1}>
                        <Typography
                          variant="body1"
                          gutterBottom
                          color="text.secondary"
                        >
                          {
                            "9.2.2.1 Total Number of books published per teacher including Op-Ed articles, Research Reports/ Policy documents /book chapters and/or translated in Bhartiya Bhashas during the last three years"
                          }
                        </Typography>
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 600, color: "text.secondary" }}
                        >
                          {formData?.researchPublications
                            ?.bookAndChapterCount || "0"}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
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
                      "9.2.3 Publications per teacher in peer-reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in index d conference proceedings (external) In multidisciplinary areas during the last three years."
                    }
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid size={{ xs: 12 }}>
                      <Box p={1}>
                        <Typography
                          variant="body1"
                          gutterBottom
                          color="text.secondary"
                        >
                          {
                            "9.2.3.1 Total number Publications per teacher in peer-reviewed journals listed in Scopus/WoS, journals identified by the university as per UGC guidelines and in indexed conference proceedings (external) In multidisciplinary areas during the last three years."
                          }
                        </Typography>
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 600, color: "text.secondary" }}
                        >
                          {formData?.researchPublications?.publicationsCount ||
                            "0"}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.researchPublications?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 9.3 Research Quality */}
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
              {"9.3 Research Quality"}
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
                      "9.3.1 Institutional h-indices from Scopus and Web of Science"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.researchQuality?.highIndex || "0"}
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
                      "9.3.2 Institutional citation indices from Scopus and Web of Science"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.researchQuality?.citationIndex || "0"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 9.4 PhDs Awarded */}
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
              {"9.4 PhDs Awarded"}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {"PhDs awarded per recognized guide during the last three years"}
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
                      "9.4.1 Number of PhDs awarded by the institution during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.phdsAwarded?.phdsAwardedCount || "0"}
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
                    {"9.4.2 Number of full-time teachers recognized as guides"}
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.phdsAwarded?.recognizedGuidesCount || "0"}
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
                      "9.4.3 Number of PhDs awarded by the institution in multidisciplinary area during the last three years"
                    }
                  </Typography>
                  <Grid container spacing={1}>
                    <Grid size={{ xs: 12 }}>
                      <Box p={1}>
                        <Typography
                          variant="body1"
                          gutterBottom
                          color="text.secondary"
                        >
                          {
                            "9.4.3.1 Number of PhDs awarded by the institution in multidisciplinary area during the last three years"
                          }
                        </Typography>
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 600, color: "text.secondary" }}
                        >
                          {formData?.phdsAwarded
                            ?.phdsAwardedInMultiDisciplinaryAreaCount || "0"}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(formData?.phdsAwarded?.supportingDocuments)}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 9.5 Research Fellowships */}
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
              {"9.5 Research Fellowships"}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {
                "9.5.1 Percentage of JRFs and SRFs among the enrolled PhD scholars in the institution during the last three years"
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
                    {""}
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.researchFellowships?.jrfSrfCount || "0"}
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
                      "9.5.1.2 Number of PhD Scholars enrolled during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.researchFellowships?.phdScholarsCount || "0"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.researchFellowships?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 9.6 Intellectual Property */}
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
              {"9.6 Intellectual Property"}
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.6.1 Total number of IPR including published/granted patents, copyrights, trademarks, Geographical Indication (GI) and Design Registrations during the last three years"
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
                              "No. of IPRs granted: patent, copyright, trademark, Geographical Indication (GI), Design Registration"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {formData?.intellectualProperty?.iprGranted?.year1}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.intellectualProperty?.iprGranted?.year2}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.intellectualProperty?.iprGranted?.year3}
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>
                            {
                              "No. of IPRs published patent, copyright, trademark, Geographical Indication (GI) and Design Registration"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.intellectualProperty?.iprPublished
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.intellectualProperty?.iprPublished
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.intellectualProperty?.iprPublished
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.6.2 Total number of OER contributed in the last three years"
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
                          <TableCell>{"No. of OER"}</TableCell>
                          <TableCell align="right">
                            {
                              formData?.intellectualProperty?.oerContributed
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.intellectualProperty?.oerContributed
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.intellectualProperty?.oerContributed
                                ?.year3
                            }
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.intellectualProperty?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 9.7 Consultancy and Training */}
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
              {"9.7 Consultancy and Training"}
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.7.1 Number of consultancy projects excluding in multidisciplinary area year-wise during the last three years"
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
                          <TableCell>{"Financial Year"}</TableCell>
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
                            {"Number of consultancy projects"}
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.projectsCount?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.projectsCount?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.projectsCount?.year3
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.7.2 Revenue generated through consultancy projects excluding in multidisciplinary area year-wise during the last three years"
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
                          <TableCell>{"Financial Year"}</TableCell>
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
                              "Revenue Generated through consultancy projects (INR in Lakhs)"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.revenueGenerated?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.revenueGenerated?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.revenueGenerated?.year3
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.7.3 Number of consultancy projects and their revenue in multidisciplinary area during the last three years"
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
                          <TableCell>{"Financial Year"}</TableCell>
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
                              "Number of consultancy projects in multidisciplinary area"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.revenueGeneratedInMultiDisciplinaryArea?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.revenueGeneratedInMultiDisciplinaryArea?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.consultancy
                                ?.revenueGeneratedInMultiDisciplinaryArea?.year3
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.7.4 Number of training programmes (MDPs, EDPs, FDPs, etc.) in respective disciplines conducted and revenue generated during the last three years"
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
                          <TableCell>{"Financial Year"}</TableCell>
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
                            {" "}
                            {"Number of Training Programmes conducted"}
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.training
                                ?.programsCount?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.training
                                ?.programsCount?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.training
                                ?.programsCount?.year3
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "9.7.5 Revenue generated through training programmes year-wise during the last three years"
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
                          <TableCell>{"Financial Year"}</TableCell>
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
                              "Revenue generated through training programmes (INR in Lakhs)"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.training
                                ?.revenueGenerated?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.training
                                ?.revenueGenerated?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.consultancyAndTraining?.training
                                ?.revenueGenerated?.year3
                            }
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.consultancyAndTraining?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewResearchAndInnovationMLTU;
