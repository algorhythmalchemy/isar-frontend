import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";

const extractGroupedClarifications = (data) => {
  const result = {
    basicEligibility: [],
    generalInformation: [],
    academicInformation: [],
    declarationAndPayment: [],
  };

  const extract = (obj, basePath = "", groupKey = "") => {
    if (typeof obj !== "object" || obj === null) return;

    for (const key in obj) {
      const path = basePath ? `${basePath}.${key}` : key;
      const value = obj[key];

      if (typeof value === "object" && value?.isClarificationRequired) {
        result[groupKey].push({
          fieldPath: path,
          message: value.clarificationMessage,
          response: value.clarificationResponse,
        });
      } else if (typeof value === "object") {
        extract(value, path, groupKey);
      }
    }
  };

  for (const section in result) {
    extract(data?.[section], section, section);
  }
  console.log("extractGroupedClarifications", result);

  return result;
};

const groupLabels = {
  basicEligibility: "Basic Eligibility",
  generalInformation: "General Information",
  academicInformation: "Academic Information",
  declarationAndPayment: "Declaration & Payment",
};

const ClarificationSummaryTable = ({ clarificationData, onViewField }) => {
  const theme = useTheme();
  const grouped = extractGroupedClarifications(clarificationData);
  const allGroups = Object.keys(grouped).filter(
    (key) => grouped[key].length > 0
  );

  if (!allGroups.length) return null;

  let srNo = 1;

  return (
    <Box my={4}>
      <Typography variant="h6" gutterBottom>
        Clarification Summary
      </Typography>
      <TableContainer component={Paper}>
        <Table size="small" sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: theme.palette.grey[200] }}>
            <TableRow>
              <TableCell width="5%">Sr. No</TableCell>
              <TableCell width="40%">Message</TableCell>
              <TableCell width="40%">Response</TableCell>
              <TableCell width="15%">View Field</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {allGroups.map((groupKey) => (
              <React.Fragment key={groupKey}>
                <TableRow>
                  <TableCell
                    colSpan={4}
                    sx={{
                      backgroundColor: theme.palette.action.hover,
                      fontWeight: 600,
                      color: theme.palette.text.primary,
                    }}
                  >
                    {groupLabels[groupKey]}
                  </TableCell>
                </TableRow>
                {grouped[groupKey].map((row) => (
                  <TableRow key={row.fieldPath}>
                    <TableCell>{srNo++}</TableCell>
                    <TableCell>{row.message}</TableCell>
                    <TableCell>{row.response}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => onViewField(row.fieldPath)}
                      >
                        View Field
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ClarificationSummaryTable;

/* How to Use 
<ClarificationSummaryTable
  clarificationData={clarificationPayload.data}
  onViewField={(fieldPath) => {
    const el = document.querySelector(`[data-path="${fieldPath}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }}
/>
 */
