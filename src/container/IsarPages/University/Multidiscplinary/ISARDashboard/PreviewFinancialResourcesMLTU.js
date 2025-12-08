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

const PreviewFinancialResourcesMLTU = ({ formData }) => {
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
      {/* 4.1.1 Ratio of Capital Income Vs Capital Expenditure */}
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
              {"4.1.1 Ratio of Capital Income Vs Capital Expenditure"}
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
                      "4.1.1 The amount received towards Capital- Government grants, management contributions, loans, endowments, etc. (INR in lakhs)"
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
                              "Total amount received towards Capital -Government grants, management contributions, loans, endowments, etc."
                            }
                          </TableCell>
                          <TableCell align="right">
                            {formData?.capitalData?.capitalIncome?.data?.year1}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.capitalData?.capitalIncome?.data?.year2}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.capitalData?.capitalIncome?.data?.year3}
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
                      formData?.capitalData?.capitalIncome?.supportingDocuments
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
                      "4.1.2 The expenditure on various infrastructure like academic infrastructure, library, hostels, laboratory, equipments, residence, amenities, payment of rentals (INR in lakhs)"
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
                              "Total expenditure on infrastructure like academic infrastructure, library, hostels, laboratory, equipments, residences, amenities, payment of rentals"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.capitalData?.capitalExpenditure?.data
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.capitalData?.capitalExpenditure?.data
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.capitalData?.capitalExpenditure?.data
                                ?.year3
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
                      formData?.capitalData?.capitalExpenditure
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
                      "4.1.3 Ratio of Capital/ Plan Income from multi-disciplinary centre Vs Capital/ Plan Expenditure towards multi- disciplinary centre"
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
                            "4.1.3.1 Amount received towards capital expenditure of multi- discipline centre during last three years"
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
                                    "Total Amount received towards capital expenditure of multi- centre"
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.capitalData
                                      ?.capitalIncomemultiDisciplinary?.data
                                      ?.year1
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.capitalData
                                      ?.capitalIncomemultiDisciplinary?.data
                                      ?.year2
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.capitalData
                                      ?.capitalIncomemultiDisciplinary?.data
                                      ?.year3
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
                            formData?.capitalData
                              ?.capitalIncomemultiDisciplinary
                              ?.supportingDocuments
                          )}
                        </Box>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Box p={1}>
                        <Typography
                          variant="body1"
                          gutterBottom
                          color="text.secondary"
                        >
                          {
                            "4.1.3.2 Expenditure incurred onwards capital expenditure of multi-discipline centre during last three years"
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
                                    "Total Expenditure incurred onwards capital expenditure of multi- discipline centre"
                                  }
                                </TableCell>

                                <TableCell align="right">
                                  {
                                    formData?.capitalData
                                      ?.capitalExpenditureMultiDisciplinary
                                      ?.data?.year1
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.capitalData
                                      ?.capitalExpenditureMultiDisciplinary
                                      ?.data?.year2
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.capitalData
                                      ?.capitalExpenditureMultiDisciplinary
                                      ?.data?.year3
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
                            formData?.capitalData
                              ?.capitalExpenditureMultiDisciplinary
                              ?.supportingDocuments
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

      {/* 4.2 Ratio of Revenue Income Vs Revenue Expenditure */}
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
              {"4.2 Ratio of Revenue Income Vs Revenue Expenditure"}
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
                      "4.2.1 The revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donations, scholarships, etc., (INR in lakhs)"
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
                              "Total revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donation, scholarships, etc"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {formData?.revenueData?.revenueIncome?.data?.year1}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.revenueData?.revenueIncome?.data?.year2}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.revenueData?.revenueIncome?.data?.year3}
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
                      formData?.revenueData?.revenueIncome?.supportingDocuments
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
                      "4.2.2 The revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and cocurricular activities, etc., (INR in lakhs)"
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
                              "Total revenue expenditure on various heads like salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc."
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.revenueData?.revenueExpenditure?.data
                                ?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.revenueData?.revenueExpenditure?.data
                                ?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.revenueData?.revenueExpenditure?.data
                                ?.year3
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
                      formData?.revenueData?.revenueExpenditure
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
                      "4.2.3 Percentage of revenue income through multi-disciplinary programs and researches"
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
                            "4.2.3.1 Total revenue income through through multi-disciplinary programs and researches"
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
                                    "Total revenue income through multi- disciplinary programs and researches"
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.revenueData
                                      ?.revenueIncomeMultiDisciplinary?.data
                                      ?.year1
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.revenueData
                                      ?.revenueIncomeMultiDisciplinary?.data
                                      ?.year2
                                  }
                                </TableCell>
                                <TableCell align="right">
                                  {
                                    formData?.revenueData
                                      ?.revenueIncomeMultiDisciplinary?.data
                                      ?.year3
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
                            formData?.revenueData
                              ?.revenueIncomeMultiDisciplinary
                              ?.supportingDocuments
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

      {/* 4.3 Financial Sustainability and Controls */}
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
              {"4.3 Financial Sustainability and Controls"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "4.3.1 Strategies for financial sustainability and Controls include"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.financialSustainabilityControls?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.financialSustainabilityControls?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewFinancialResourcesMLTU;
