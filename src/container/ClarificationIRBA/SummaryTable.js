import React, { useMemo } from "react";
import Grid from "@mui/system/Grid";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  TableContainer,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { borderRadius } from "@mui/system/borders";

const cellWrapStyle = {
  maxWidth: "200px",
  whiteSpace: "normal",
  wordBreak: "break-word",
};

// Helper function to format section keys into readable titles
const formatSectionTitle = (key) => {
  if (key === "declarationAndPayment") return "Declaration Details";
  const result = key.replace(/([A-Z])/g, " $1");
  return result.charAt(0).toUpperCase() + result.slice(1);
};

const SummaryTable = ({ summaryData = null, onViewDetails = () => {} }) => {
  const { t } = useTranslation();
  const STRIPE_COLOR = "#F2F5FB"; // light stripe
  const NORMAL_COLOR = "#fff";
  // 1. MODIFICATION: Change the data structure to be grouped by section
  const groupedTableData = useMemo(() => {
    if (!summaryData) {
      return {}; // Return an empty object instead of an array
    }

    const processedData = {};
    const sections = Object.keys(summaryData);

    sections.forEach((sectionKey) => {
      const fields = summaryData[sectionKey];
      if (Array.isArray(fields)) {
        // Filter and map fields that have a clarification message
        const clarifiedFields = fields
          .filter(
            (field) =>
              field.clarificationMessage &&
              field.clarificationMessage.trim() !== ""
          )
          .map((field, index) => ({
            id: `${sectionKey}-${field.fieldId}-${field.fieldIndex || index}`,
            field: field.fieldName,
            clarificationMessage: field.clarificationMessage,
            heiResponse: field.clarificationResponse || "NA",
            sectionKey: sectionKey,
            fieldId: field.fieldId,
            ...field,
          }));

        // If there are any fields with clarifications for this section, add them to our object
        if (clarifiedFields.length > 0) {
          processedData[sectionKey] = clarifiedFields;
        }
      }
    });

    return processedData;
  }, [summaryData]);

  // To keep a running count for the serial number across all sections
  let serialNumber = 0;

  return (
    <Grid container spacing={2} justifyContent={"center"}>
      <Grid size={12}>
        {" "}
        {/* Use item and xs for proper Grid layout */}
        <Typography color="#606060" variant="h6" gutterBottom>
          {t("Clarification_Summary")}
        </Typography>
        <TableContainer sx={{ mt: 2, borderRadius: 2, overflow: "hidden" }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell
                  style={{
                    backgroundColor: "#162F6A",
                    color: "#fff",
                    width: "5%",
                  }}
                >
                  <strong>{t("Number")}</strong>
                </TableCell>
                <TableCell
                  style={{
                    backgroundColor: "#162F6A",
                    color: "#fff",
                    width: "20%",
                  }}
                >
                  <strong>{t("Field")}</strong>
                </TableCell>
                <TableCell
                  style={{
                    backgroundColor: "#162F6A",
                    color: "#fff",
                    width: "35%",
                  }}
                >
                  <strong>{t("Clarification_Message")}</strong>
                </TableCell>
                <TableCell
                  style={{
                    backgroundColor: "#162F6A",
                    color: "#fff",
                    width: "25%",
                  }}
                >
                  <strong>{t("HEI_Response")}</strong>
                </TableCell>
                <TableCell
                  style={{
                    backgroundColor: "#162F6A",
                    color: "#fff",
                    width: "15%",
                  }}
                >
                  <strong>{t("Actions")}</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {/* 2. MODIFICATION: Use nested loops to render grouped data */}
              {Object.keys(groupedTableData).length > 0 ? (
                Object.keys(groupedTableData).map((sectionKey) => (
                  // Use React.Fragment to group the section header and its rows
                  <React.Fragment key={sectionKey}>
                    {/* Section Header Row */}
                    <TableRow
                      sx={{
                        backgroundColor: "#DADFFF",
                        borderRadius: 2,
                        overflow: "hidden",

                        "& td": {
                          borderBottom: "none",
                          fontWeight: "bold",
                        },
                      }}
                    >
                      <TableCell colSpan={5}>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: "bold" }}
                        >
                          {formatSectionTitle(sectionKey)}
                        </Typography>
                      </TableCell>
                    </TableRow>

                    {/* Data Rows for this section */}
                    {groupedTableData[sectionKey].map((row, index) => {
                      serialNumber++; // Increment the global serial number
                      return (
                        <TableRow
                          key={row.id}
                          sx={{
                            backgroundColor:
                              index % 2 === 0 ? NORMAL_COLOR : STRIPE_COLOR,
                          }}
                        >
                          <TableCell>{serialNumber}</TableCell>
                          <TableCell>{row.field}</TableCell>
                          <TableCell sx={cellWrapStyle}>
                            {row.clarificationMessage}
                          </TableCell>
                          <TableCell>{row.heiResponse}</TableCell>
                          <TableCell>
                            <Button
                              sx={{ borderRadius: 2, color: "#0049FF" }}
                              onClick={() => onViewDetails(row)}
                              variant="outlined"
                              size="medium"
                            >
                              {t("View")}
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </React.Fragment>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No clarifications found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
};

export default SummaryTable;
