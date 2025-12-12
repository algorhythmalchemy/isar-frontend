import React, { useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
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

import NaaCLoader from "@/components/NaaCLoader";

import { PreviewFile } from "@/lib/axiosApiServices";
import { API_VARIANT_TYPE, LOCAL_YEAR_DATA } from "@/utils/constant";
import { useAuth } from "@/context/AuthContext";
const PreviewStudentOutcomesMLTATC = ({ formData }) => {
  const [isPreviewing, setIsPreviewing] = useState(false);
  const { userInfo, instituteData } = useAuth();
  const yearsData =
    instituteData?.eligibleAcademicYears?.length > 0
      ? instituteData?.eligibleAcademicYears
      : LOCAL_YEAR_DATA;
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
      {/* 8.1 Student Enrollment */}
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
              {"8.1 Student Enrollment"}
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
                      "8.1.1 Percentage of students admitted in the first year of various the programmes against the sanctioned seats, during the last three years."
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.studentEnrollment?.studentsEnrollmentPercentage?.toFixed(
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
                      "8.1.1.1 Total number students admitted in the first year of various programmes year-wise, during the last three years"
                    }
                  </Typography>
                  <TableContainer
                    sx={{
                      border: "1px dashed #BDBDBD",
                      borderRadius: 3,
                      backgroundColor: "#f6f6f6",
                      marginBottom: 4,
                      p: 2,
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
                              "Number of students admitted in the first year of various programmes"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.studentsAdmitted
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.studentsAdmitted
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.studentsAdmitted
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
                      "8.1.2.1 Total number of sanctioned seats in the first year of various programmes year-wise, during the last three years"
                    }
                  </Typography>
                  <TableContainer
                    sx={{
                      border: "1px dashed #BDBDBD",
                      borderRadius: 3,
                      backgroundColor: "#f6f6f6",
                      marginBottom: 4,
                      p: 2,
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
                              "Number of sanctioned seats in the first year of various programmes"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.sanctionedSeats
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.sanctionedSeats
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.sanctionedSeats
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
                    {
                      "8.1.2 Percentage of students admitted in the first year of various multidisciplinary programmes against the sanctioned seats, during the last three years"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.studentEnrollment?.studentsEnrollmentPercentage?.toFixed(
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
                      "8.1.2.1 Total number students admitted in the first year of various programmes year-wise, during the three years"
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
                              "Number of students admitte d in the first year of"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment
                                ?.studentsAdmittedInMultidisciplinaryPrograms
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment
                                ?.studentsAdmittedInMultidisciplinaryPrograms
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment
                                ?.studentsAdmittedInMultidisciplinaryPrograms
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
                      "8.1.2.2 Total number of sanctioned seats in the first year of various multidisciplinary programmes year-wise, during the last three years"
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
                              "Number of sanctioned seats in the first year of various multidisciplinar y programmes"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.sanctionedSeats
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.sanctionedSeats
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.studentEnrollment?.sanctionedSeats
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
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.studentEnrollment?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 8.2 Graduate Progression */}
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
              {"8.2 Graduate Progression"}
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
                      "8.2.1 Percentage of graduates progressing to higher education/ placement/employment, selfemployment/entrepreneur /research and social work during the last three years."
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.graduateProgression?.graduateProgressionPercentage?.toFixed(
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
                      "8.2.1.1 Number of graduates progressing to higher education/ placement/ employment, self-employment /entrepreneur/ research and social work during the last three years"
                    }
                  </Typography>
                  <TableContainer
                    sx={{
                      border: "1px dashed #BDBDBD",
                      borderRadius: 3,
                      backgroundColor: "#f6f6f6",
                      marginBottom: 4,
                      p: 2,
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
                              "Number of graduates who Progressed to higher education and research"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year1?.higherEducation
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year1?.placed
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year1?.entrepreneur
                            }
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>
                            {"Placed through campus interviews or otherwise"}
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year2?.higherEducation
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year2?.placed
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year2?.entrepreneur
                            }
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>
                            {"Entrepreneurs/self-employed / Social workers"}
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year3?.higherEducation
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year3?.placed
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.progressionData
                                ?.year3?.entrepreneur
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
                      "8.2.1.2 Number of students graduated year-wise, during the last three years"
                    }
                  </Typography>
                  <TableContainer
                    sx={{
                      border: "1px dashed #BDBDBD",
                      borderRadius: 3,
                      backgroundColor: "#f6f6f6",
                      marginBottom: 4,
                      p: 2,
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
                            {"Number of students who graduated"}
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.studentsGraduated
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.studentsGraduated
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.graduateProgression?.studentsGraduated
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
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.graduateProgression?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 8.3 Awards/Prizes/Recognitions in curricular and extended curricular areas. */}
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
                "8.3 Awards/Prizes/Recognitions in curricular and extended curricular areas."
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
                      "8.3.1 Number of external academic awards and recognitions received by the students during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.awardsAndRecognitions?.academicAwardsCount ||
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
                  <Typography variant="body1" gutterBottom color="primary">
                    {
                      "8.3.2 Number of external awards/ medals for performance in extended curricular activities and sports at District/ University/ inter-University / state/ national events for students during the last three years"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.awardsAndRecognitions
                      ?.curricularAndSportsAwardsCount || "0"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.awardsAndRecognitions?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 8.4 Learning Experience (Student and Alumni Feedback survey) */}
      {/* <Grid size={{ xs: 12 }}>
        <Card   variant="outlined"
          sx={{
            p: 0,
            borderRadius: 3,
            border: "1px dashed #BDBDBD",
            borderRadius: 3,
            backgroundColor: "#F6F6F6",
          }}>
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {t(
                "8.4 Learning Experience (Student and Alumni Feedback survey)"
              )}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {t(
                "(Database of all students on roll and alumni during the last three years needs to be prepared as per data template and shared with NAAC along with the online submission of QAF)"
              )}
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {t("Supporting Documents")}:
              </Typography>
              {renderDocuments(
                formData?.learningExperienceSurvey?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid> */}
    </Grid>
  );
};

export default PreviewStudentOutcomesMLTATC;
