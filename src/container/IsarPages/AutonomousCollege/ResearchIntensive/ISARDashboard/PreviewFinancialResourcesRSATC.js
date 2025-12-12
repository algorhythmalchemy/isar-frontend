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
const PreviewFinancialResourcesRSATC = ({ formData }) => {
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
      {/* 4.1 Ratio of Revenue Income Vs Revenue Expenditure */}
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
              {"4.1.1 Ratio of Revenue Income Vs Revenue Expenditure"}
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
                      "4.1.1.1 The revenue income from multiple sources like fees, R&D grants, salary grants, alumni contribution, consultancy, endowments, donations, scholarships, etc., (INR in lakhs)"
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
                      "4.1.1.2 The revenue expenditure on various heads like research funds, seed money , salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and cocurricular activities, etc., (INR in lakhs)"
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
                            {
                              "Total revenue expenditure on various heads like research funds, seed money, Support for attending research conferences, salaries, maintenance, administration, scholarships and assistance, electricity, transport, career guidance and skilling, employee benefits, extracurricular and co-curricular activities, etc."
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
                  <Typography variant="h6" gutterBottom color="primary">
                    {
                      "4.1.2 Percentage of fund generated for research and seed money out of the total income"
                    }
                  </Typography>
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {
                      "4.1.2.1 The revenue income from multiple sources like research funds, seed money, Support for attending research conferences"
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
                            {
                              "Total revenue income from multiple sources like research funds, seed money, Support for attending research conferences"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {formData?.revenueData?.fundGeneration?.data?.year1}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.revenueData?.fundGeneration?.data?.year2}
                          </TableCell>
                          <TableCell align="right">
                            {formData?.revenueData?.fundGeneration?.data?.year3}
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
                      formData?.revenueData?.fundGeneration?.supportingDocuments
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
                  <Typography variant="h6" gutterBottom color="primary">
                    {
                      "4.1.3. Percentage of Expenditure towards research and seed money out of the total expenditure"
                    }
                  </Typography>
                  <Typography variant="subtitle1" gutterBottom color="primary">
                    {
                      "4.1.3.1 Total Expenditure towards like research funds, seed money, Support for attending research conferences"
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
                            {
                              "Total Expenditure towards like research funds, seed money, Support for attending research conferences"
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.revenueData?.researchFundExpenditure
                                ?.data?.year1
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.revenueData?.researchFundExpenditure
                                ?.data?.year2
                            }
                          </TableCell>
                          <TableCell align="right">
                            {
                              formData?.revenueData?.researchFundExpenditure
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
                      formData?.revenueData?.researchFundExpenditure
                        ?.supportingDocuments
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

export default PreviewFinancialResourcesRSATC;
