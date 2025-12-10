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

import { useAuth } from "@/context/AuthContext";

import { PreviewFile } from "@/lib/axiosApiServices";

import { LOCAL_YEAR_DATA } from "@/utils/constant";

const PreviewLearningAndTeachingHSAFC = ({ formData }) => {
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
                    {"5.1.1 Teaching-learning strategies include"}
                  </Typography>
                  {renderSelectedOptions(
                    formData?.pedagogicalApproaches?.basicStrategies
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.pedagogicalApproaches?.basicStrategies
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
                    {"5.1.2 Clinical Enrichment Approaches"}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    gutterBottom
                  >
                    {
                      "Number of non-credit (Value-added courses outside the curriculum) courses offered during the last three years."
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.pedagogicalApproaches?.advancedStrategies
                      ?.interDisciplinaryCourseCount || "0"}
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
                      "5.1.2.2 Institute effectively facilitates special competencies in the training of the learners in all its programme relating to"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.pedagogicalApproaches?.advancedStrategies
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.pedagogicalApproaches?.advancedStrategies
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
              formData?.learningManagementSystem?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.learningManagementSystem?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.3 Internships,Projects, etc. */}
      {/* <Grid size={{ xs: 12 }}>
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
              {"5.3 Internships,Projects, etc."}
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
                      "Percentage of students undertaking projects, internships and on-the-job-training (OJT) during the last three years"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.ojtAndInternships?.ojtPercentage?.toFixed(2) ||
                      "0"}
                    %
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
                      "5.3.1 Number of students undertaking projects, internships and on-the-job-training (OJT) year-wise during the last three years"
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
                              "Number of students undertaking projects, internships and on-the-job-training (OJT)"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {formData?.ojtAndInternships?.data?.year1}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.ojtAndInternships?.data?.year2}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.ojtAndInternships?.data?.year3}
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
                formData?.ojtAndInternships?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid> */}

      {/* 5.3 Holistic and Experiential Learning */}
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
              {"5.3 Holistic and Experiential Learning"}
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
                  <Typography variant="h6" gutterBottom color="primary">
                    {"5.3.1 Holistic Approach to Healthcare"}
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
                          {
                            "The institute seamlessly integrates cross-cutting issues relevant to the professional development of the learner by incorporating"
                          }
                        </Typography>
                        {renderSelectedOptions(
                          formData?.holisticAndExperientialLearning
                            ?.holisticApproach?.supportingDocuments
                        )}
                        <Box sx={{ mt: 1 }}>
                          <Typography variant="subtitle2" gutterBottom>
                            {"Supporting Documents"}:
                          </Typography>
                          {renderDocuments(
                            formData?.holisticAndExperientialLearning
                              ?.holisticApproach?.supportingDocuments,
                            true
                          )}
                        </Box>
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
                  <Typography variant="h6" gutterBottom color="primary">
                    {"5.3.2 Internships, Projects, etc."}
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
                          {
                            "Percentage of students undertaking projects, internships, and on-the-job-training (OJT) during the last three years"
                          }
                        </Typography>
                        <Typography variant="subtitle2" gutterBottom>
                          (Auto-calculated value based on the formula)
                        </Typography>
                        {/* <Typography
                      variant="h5"
                      sx={{ fontWeight: 600, color: "text.secondary" }}
                    >
                      {formData?.ojtAndInternships?.ojtPercentage?.toFixed(2) ||
                        "0"}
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
                        <Typography
                          variant="subtitle1"
                          gutterBottom
                          color="primary"
                        >
                          {
                            "5.3.2.1 Number of students undertaking projects, internships, and on-the-job- training (OJT) year-wise during the last three years"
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
                                    "Number of students undertaking projects, internships and on-the-job-training (OJT)"
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.holisticAndExperientialLearning
                                      ?.internshipData?.numberOfStudents?.year1
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.holisticAndExperientialLearning
                                      ?.internshipData?.numberOfStudents?.year2
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.holisticAndExperientialLearning
                                      ?.internshipData?.numberOfStudents?.year3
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
                            formData?.holisticAndExperientialLearning
                              ?.internshipData?.supportingDocuments
                          )}
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 5.4 Catering to Learning Diversity */}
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
              {"5.4 Catering to Learning Diversity"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {"5.4.1 Support for Differential Learning includes"}
            </Typography>
            {renderSelectedOptions(
              formData?.learningDiversitySupport?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.learningDiversitySupport?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewLearningAndTeachingHSAFC;
