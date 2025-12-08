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

const PreviewGovernanceAndAdministrationHSU = ({ formData }) => {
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
      {/* 7.1 Institutional Development Plan */}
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
              {"7.1 Institutional Development Plan"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.1.1 The Institution has clearly stated its vision and mission which are aligned with the Institutional Development Plan (IDP) / strategic plan through"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.institutionalDevelopmentPlan?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.institutionalDevelopmentPlan?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.2 Effective Leadership */}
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
              {"7.2 Effective Leadership"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.2.1 Effective leadership is reflected in various Institutional practices through"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.effectiveLeadership?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.effectiveLeadership?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.3 Quality Assurance System */}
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
              {"7.3 Quality Assurance System"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.3.1 The institution has a dynamic Internal Quality Assurance Cell /System and its facets are"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.qualityAssuranceSystem?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.qualityAssuranceSystem?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.4 Hospital Quality Assurance */}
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
              {"7.4 Hospital Quality Assurance"}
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
                      "7.4.1 Accreditations certifications received by the teaching hospital attached to the institute from various bodies , such as NABH, NABL, ISO and other national and international agencies of repute"
                    }
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.secondary" }}
                  >
                    {formData?.hospitalQualityAssurance?.accreditations
                      ?.accreditationCount || "0"}
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.hospitalQualityAssurance?.accreditations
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
                      "7.4.2 Infection prevention and control practices are implemented in the hospital and campus premises to ensure the safety and well-being of staff, students, and visitors"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.hospitalQualityAssurance
                      ?.infectionControlPractices?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.hospitalQualityAssurance
                        ?.infectionControlPractices?.supportingDocuments,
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
                      "7.4.3 Hospital Quality Assurance Committee (HQAC) periodically conducts and monitors"
                    }
                  </Typography>
                  {renderSelectedOptions(
                    formData?.hospitalQualityAssurance?.hqacMonitoringActivities
                      ?.supportingDocuments
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {"Supporting Documents"}:
                    </Typography>
                    {renderDocuments(
                      formData?.hospitalQualityAssurance
                        ?.hqacMonitoringActivities?.supportingDocuments,
                      true
                    )}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.5 Act, Statutory Compliance and Public Disclosure */}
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
              {"7.5 Act, Statutory Compliance and Public Disclosure"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.5.1 The Act, Statutes, Ordinances, Regulations of the university are framed in accordance with the statutory guidelines and made available on the institutional website."
              }
            </Typography>
            {renderSelectedOptions(
              formData?.statutoryCompliance?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.statutoryCompliance?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.6 Student and Employee Welfare */}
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
              {"7.6 Student and Employee Welfare"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.6.1 The Institution has effective welfare measures for teaching and non-teaching staff which include the following"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.employeeWelfare?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.employeeWelfare?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.7 Efforts for Employability */}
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
              {"7.7 Efforts for Employability"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.7.1 The Institution has taken the following efforts for employability"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.effortsForEmployability?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.effortsForEmployability?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.8 Grievance Handling */}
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
              {"7.8 Grievance Handling"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.8.1 The Institution has the following redressal cells to resolve grievances"
              }
            </Typography>
            {renderSelectedOptions(
              formData?.grievanceHandling?.supportingDocuments
            )}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.grievanceHandling?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.9 e-Governance */}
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
              {"7.9 e-Governance"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.9.1 The Institution has implemented the policy on Digital India and its e-governance activities are reflected through"
              }
            </Typography>
            {renderSelectedOptions(formData?.egovernance?.supportingDocuments)}
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                {"Supporting Documents"}:
              </Typography>
              {renderDocuments(
                formData?.egovernance?.supportingDocuments,
                true
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.10 National and International Collaborations */}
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
              {"7.10 National and International Collaborations"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.10.1 The University promotes national and/or international Collaborations through"
              }
            </Typography>
            <TableContainer
              sx={{
                border: "1px dashed #BDBDBD",
                borderRadius: 3,
                backgroundColor: "#fff",
              }}
            >
              <Table
                sx={{ minWidth: 650 }}
                size="small"
                aria-label="a dense table"
              >
                <TableHead>
                  <TableRow>
                    <TableCell>{"Sr.no"}</TableCell>
                    <TableCell align="left">{"Items"}</TableCell>
                    <TableCell align="right">{"National"}</TableCell>
                    <TableCell align="right">{"International"}</TableCell>
                    <TableCell align="right">{"Supporting Document"}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {formData?.collaborations?.collaborationItems?.map(
                    (item, index) => {
                      const itemLabels = [
                        "Student exchange",
                        "Faculty exchange",
                        "Networking and sharing of Resources",
                        "Mentorship programmes",
                        "Research Collaboration",
                        "Industry/Community collaboration",
                        "None of the above",
                      ];

                      return (
                        <TableRow key={item.collaborationId}>
                          <TableCell align="left">{index + 1}</TableCell>
                          <TableCell align="left">
                            {itemLabels[index] || "-"}
                          </TableCell>
                          <TableCell align="right">
                            {item.national ? "Yes" : "No"}
                          </TableCell>
                          <TableCell align="right">
                            {item.international ? "Yes" : "No"}
                          </TableCell>
                          <TableCell align="right">
                            {renderDocuments(item.supportingDocuments)}
                          </TableCell>
                        </TableRow>
                      );
                    }
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>

      {/* 7.11 Faculty Retention */}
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
              {"7.11 Faculty Retention"}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {
                "7.11.1 Percentage of full-time teachers retained during the last three years"
              }
            </Typography>
            <Typography variant="subtitle2" gutterBottom>
              (Auto-calculated value based on the formula)
            </Typography>
            {/* <Typography
              variant="h5"
              sx={{ fontWeight: 600, color: "text.secondary" }}
            >
              {formData?.facultyRetention?.retentionPercentage.toFixed(2) ||
                "0"}
              %
            </Typography> */}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PreviewGovernanceAndAdministrationHSU;
