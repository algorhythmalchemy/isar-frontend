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
import { useRouter } from "next/router";
import UniversityEditPages from "./RegistrationsUniversity/UniversityEditPages";
import CollegeEditPage from "./RegistrationsCollege/CollegeEditPage";
import { useTranslation } from "react-i18next";

const cellWrapStyle = {
  maxWidth: "200px",
  whiteSpace: "normal",
  wordBreak: "break-word",
};

// Helper function to format section keys into readable titles
const formatSectionTitle = (key) => {
  const result = key.replace(/([A-Z])/g, " $1");
  return result.charAt(0).toUpperCase() + result.slice(1);
};

const SummaryTableHEI = ({
  status,
  summaryData = null,
  clarificationId,
  previewData,
  editPagesEnable,
  setEnableData,
}) => {
  const router = useRouter();
  const { t } = useTranslation();
  const institutionType = previewData?.basicDetails?.institutionType;

  console.log(status, "status");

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
      {!editPagesEnable ? (
        <Grid size={12}>
          {" "}
          {/* Use item and xs for proper Grid layout */}
          <Typography variant="h6" gutterBottom>
            {t("Clarification_Summary")}
          </Typography>
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell style={{ width: "5%" }}>
                    <strong>{t("Number")}</strong>
                  </TableCell>
                  <TableCell style={{ width: "20%" }}>
                    <strong>{t("Field")}</strong>
                  </TableCell>
                  <TableCell style={{ width: "35%" }}>
                    <strong>{t("Clarification_Message")}</strong>
                  </TableCell>
                  <TableCell style={{ width: "25%" }}>
                    <strong>{t("HEI_Response")}</strong>
                  </TableCell>
                  <TableCell style={{ width: "15%" }}>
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
                      <TableRow sx={{ backgroundColor: "rgba(0, 0, 0, 0.04)" }}>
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
                      {groupedTableData[sectionKey].map((row) => {
                        serialNumber++; // Increment the global serial number
                        return (
                          <TableRow key={row.id}>
                            <TableCell>{serialNumber}</TableCell>
                            <TableCell>{row.field}</TableCell>
                            <TableCell sx={cellWrapStyle}>
                              {row.clarificationMessage}
                            </TableCell>
                            <TableCell>{row.heiResponse}</TableCell>
                            <TableCell>
                              <Button
                                onClick={() => {
                                  setEnableData(true);
                                  router.push({
                                    pathname: "/clarification/",
                                    hash: `${row?.fieldId}`, // or simply `#id` if static
                                  });
                                }}
                                variant="outlined"
                                size="small"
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
      ) : (
        <Grid size={12}>
          {institutionType === "University" ? (
            <UniversityEditPages
              previewData={previewData}
              clarificationId={clarificationId}
              summaryData={summaryData}
              status={status}
            />
          ) : institutionType === "College" ? (
            <CollegeEditPage
              previewData={previewData}
              clarificationId={clarificationId}
              summaryData={summaryData}
              status={status}
            />
          ) : null}
        </Grid>
      )}
    </Grid>
  );
};

export default SummaryTableHEI;
