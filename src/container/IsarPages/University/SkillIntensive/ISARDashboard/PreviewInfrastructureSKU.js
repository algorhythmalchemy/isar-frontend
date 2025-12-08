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

const PreviewInfrastructureSKU = ({ formData }) => {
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

  const facilities = formData?.physicalInfrastructure?.facilities || [];

  const essentialFacilities = facilities.filter(
    (f) => f.facilityType === "ESSENTIAL"
  );
  const auxiliaryFacilities = facilities.filter(
    (f) => f.facilityType === "AUXILIARY"
  );

  const essentialFacilitiesLabels = [
    "Teaching / Learning Laboratories",
    "Research labs",
    "Smart classrooms",
    "Skill Workshops",
    "Innovation Labs",
    "Practical Labs",
    "Training Centres sponsored by Industry",
    "Center of excellence",
    "Hardware/ Electronics/ Software Labs",
    "Hostel",
    "Canteen",
    "Sports facilities",
    "Playgrounds",
    "Separate, clean washrooms for girls & boys",
    "Potable drinking water facilities",
    "Ladies Common Room",
  ];

  const auxiliaryFacilitiesLabels = [
    "Language lab",
    "Auditoriums",
    "Gymnasium",
    "Seminar halls",
    "Health and wellness center",
    "Guest House",
    "Transportation facilities",
    "Museum",
    "Artifacts (classification in terms of academic/non‑curriculum/Area)",
    "Ladies Common Room",
  ];

  const renderYesNo = (value) => {
    if (value === true || value === "true") return "Yes";
    if (value === false || value === "false") return "No";
    return "Not Specified";
  };

  const renderEssentialTable = (data) => (
    <TableContainer
      sx={{
        marginBottom: 4,
        border: "1px solid #BDBDBD",
        borderRadius: 3,
        backgroundColor: "#FFF",
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>{"Sr. No."}</TableCell>
            <TableCell>{"Facilities"}</TableCell>
            <TableCell>{"Number"}</TableCell>
            <TableCell>{"Details"}</TableCell>
            <TableCell>{"Supporting Documents"}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.map((facility, index) => {
            const isSrNo9 = index === 14; // zero-based index 8 means Sr. No. 9
            return (
              <TableRow key={facility?.facilityId}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{essentialFacilitiesLabels[index]}</TableCell>
                <TableCell>
                  {isSrNo9
                    ? "Yes"
                    : facility?.details?.capacity || facility?.details?.text}
                </TableCell>
                <TableCell>
                  {isSrNo9
                    ? facility?.booleanValue?.details
                    : facility?.details?.facilitiesDescription || "-"}
                </TableCell>
                <TableCell>
                  {renderDocuments(facility?.supportingDocuments)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const renderAuxiliaryTable = (data) => (
    <TableContainer
      sx={{
        marginBottom: 4,
        border: "1px solid #BDBDBD",
        borderRadius: 3,
        backgroundColor: "#FFF",
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>{"Sr. No."}</TableCell>
            <TableCell>{"Facilities"}</TableCell>
            <TableCell>{"Number"}</TableCell>
            <TableCell>{"Details"}</TableCell>
            <TableCell>{"Supporting Documents"}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.map((facility, index) => (
            <TableRow key={facility?.facilityId}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{auxiliaryFacilitiesLabels[index]}</TableCell>
              <TableCell>
                {facility?.details?.capacity || facility?.details?.text}
              </TableCell>
              <TableCell>
                {facility?.details?.facilitiesDescription || "-"}
              </TableCell>
              <TableCell>
                {renderDocuments(facility?.supportingDocuments)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Grid container direction="column" spacing={2}>
      {/* 3.1 Physical Infrastructure */}
      <Grid size={{ xs: 12 }}>
        <Card
          sx={{
            p: 2,
            backgroundColor: "#F6F6F6",
            borderRadius: 3,
            border: "1px solid #BDBDBD",
          }}
        >
          <CardContent>
            <Typography variant="h6" gutterBottom color="primary">
              {"3.1 Physical Infrastructure"}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {
                "3.1.1 The physical infrastructure facilities available in the institution includes the following (as per the requirements stipulated by the statutory authorities)"
              }
            </Typography>
            <Typography variant="h6" sx={{ mb: 1 }}>
              {"Essential Facilities"}
            </Typography>
            {renderEssentialTable(essentialFacilities)}
            <Typography variant="h6" sx={{ mb: 1 }}>
              {"Auxiliary Facilities"}
            </Typography>
            {renderAuxiliaryTable(auxiliaryFacilities)}
          </CardContent>
        </Card>
      </Grid>

      {/* 3.2 Learning Resources */}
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
              {"3.2 Learning Resources"}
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
                      "3.2.1 Percentage of expenditure on purchase/subscription of books, e-books and digital resources during last three years (INR in lakhs)"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.learningResources?.percentageOfExpenditure?.toFixed(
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
                      "3.2.1.1 Expenditure on purchase/subscription of books, e-books and digital resources year-wise during last three years (INR in Lakhs)"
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
                              "Expenditure on purchase/subscription of books, e-books and digital resources (INR in Lakhs)"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.learningResources?.expenditureOnBooks
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.learningResources?.expenditureOnBooks
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.learningResources?.expenditureOnBooks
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
                      "3.2.1.2 Total Expenditure excluding salary year-wise during the last three years (INR in Lakhs)"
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
                              "Total revenue expenditure excluding salary (INR in Lakhs)"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.learningResources
                                ?.totalExpenditureExcludingSalary?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.learningResources
                                ?.totalExpenditureExcludingSalary?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.learningResources
                                ?.totalExpenditureExcludingSalary?.year3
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
                formData?.learningResources?.supportingDocuments
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 3.3 Research Resources for Skill-based / Work-based Research */}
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
              {"3.3 Research Resources for Skill-based / Work-based Research"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "3.3.1 Research resources available at the institution during the last three years"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.researchResources?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.researchResources?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 3.4 IT Infrastructure */}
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
              {"3.4 IT Infrastructure"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "The IT infrastructure facilities available in the institution viz"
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
                      "3.4.1 Total available bandwidth of internet connection in the Institution (in MBPS) for the latest completed academic year"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.itInfrastructure?.totalBandwidthMbps || "0"}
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
                      "3.4.2 Student-Computer ratio for the latest completed academic year"
                    }
                  </Typography>
                  <Typography variant="subtitle2" gutterBottom>
                    (Auto-calculated value based on the formula)
                  </Typography>
                  {/* <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.itInfrastructure?.studentComputerRatio?.toFixed(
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
                      "3.4.2.1 Number of desktops/laptops available for student’s usage"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.itInfrastructure
                      ?.desktopsLaptopsForStudentsCount || "0"}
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
                      "3.4.3 Availability of Wi-Fi facility in the campus and classrooms"
                    }
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {"Answer"}:{" "}
                    {renderYesNo(formData?.itInfrastructure?.wifiAvailable)}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(formData?.itInfrastructure?.supportingDocuments)}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 3.5 Divyangjan-friendly Infrastructure and facilities */}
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
              {"3.5 Divyangjan-friendly Infrastructure and facilities"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "3.5.1 The institution has Divyangjan-friendly, barrier-free environment facilities like"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.divyangjanFriendlyFacilities?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.divyangjanFriendlyFacilities?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 3.6 Innovation Resources */}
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
              {"3.6 Innovation Resources"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {"3.6.1 Availability of"}
            </Typography>
            {renderSelectedOptions(
              formData?.innovationResources?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.innovationResources?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewInfrastructureSKU;
