import React, { useEffect, useMemo, useState } from "react";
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
  CircularProgress,
} from "@mui/material";
import { useSelector } from "react-redux";
import { getSummaryData } from "@/lib/axiosApiServices";

const cellWrapStyle = {
  maxWidth: "200px", // Adjust this width as needed for your layout
  whiteSpace: "normal",
  wordBreak: "break-word",
};
// const dummyData = [
//   {
//     id: 1,
//     field: "College Name",
//     clarificationMessage: "Please provide the updated name",
//     heiResponse: "Name updated to 'ABC College of Engineering'",
//   },
//   {
//     id: 2,
//     field: "Establishment Year",
//     clarificationMessage: "Mismatch in documents",
//     heiResponse: "Corrected year to 1998",
//   },
//   {
//     id: 3,
//     field: "Affiliation Status",
//     clarificationMessage: "Status not clear",
//     heiResponse: "Affiliated to XYZ University",
//   },
// ];

const SummaryTable = ({ onViewDetails = () => {} }) => {
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(false);

  // console.log("summary data", summaryData);

  const { clarificationId } = useSelector(
    (state) => state.irbaClarification.clarificationData
  );
  useEffect(() => {
    if (!clarificationId) {
      return;
    }
    setLoading(true);
    getSummaryData(clarificationId)
      .then((res) => {
        if (res) {
          setSummaryData(res);
        }
      })
      .catch((err) => {
        console.error("Error fetching summary data: ", err);
        setSummaryData({});
      })
      .finally(() => {
        setLoading(false);
      });
  }, [clarificationId]);

  const tableData = useMemo(() => {
    // Guard clause: If summaryData is not yet loaded or is null, return an empty array
    if (!summaryData) {
      return [];
    }

    const processedData = [];
    const sections = Object.keys(summaryData);

    sections.forEach((sectionKey) => {
      const fields = summaryData[sectionKey];
      if (Array.isArray(fields)) {
        fields.forEach((field, index) => {
          if (
            field.clarificationMessage &&
            field.clarificationMessage.trim() !== ""
          ) {
            processedData.push({
              id: `${sectionKey}-${field.fieldId}-${field.fieldIndex || index}`,
              field: field.fieldName,
              clarificationMessage: field.clarificationMessage,
              heiResponse: field.clarificationResponse || "NA",
              sectionKey: sectionKey,
              fieldId: field.fieldId,
            });
          }
        });
      }
    });
    return processedData;
  }, [summaryData]);
  return (
    <Grid container spacing={2} justifyContent={"center"}>
      <Grid size={12}>
        <Typography variant="h6" gutterBottom>
          Clarification Summary
        </Typography>
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Sr.</strong>
                </TableCell>
                <TableCell>
                  <strong> Field</strong>
                </TableCell>
                <TableCell>
                  <strong> Clarification Message</strong>
                </TableCell>
                <TableCell>
                  <strong>HEI Response</strong>
                </TableCell>
                <TableCell>
                  <strong>Action</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData?.map((row, index) => (
                <TableRow key={row.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{row.field}</TableCell>
                  <TableCell sx={cellWrapStyle}>
                    {row.clarificationMessage}
                  </TableCell>
                  <TableCell>{row.heiResponse}</TableCell>
                  <TableCell>
                    <Button
                      onClick={() => onViewDetails(row)}
                      variant="outlined"
                      size="small"
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
};

export default SummaryTable;
