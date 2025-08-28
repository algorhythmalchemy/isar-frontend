import { STATUS_CLARIFICATIONS } from "@/components/Clarification/clarificationConstants";
import { useAuth } from "@/context/AuthContext";
import { getIsarHeiSummary } from "@/lib/axiosApiServices";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Box from "@mui/system/Box";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

function IsarSummaryTable() {
  const [clarificationHistData, setClarificationHistData] = useState({});
  const [heiSummaryData, setHeiSummaryData] = useState({});
  const { t } = useTranslation();
  const router = useRouter();
  const { userInfo } = useAuth();

  const getSummaryData = async () => {
    try {
      const res = await getIsarHeiSummary(userInfo?.instituteId);
      console.log(res, "res data");
      setHeiSummaryData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getSummaryData();
  }, []);

  const backendData = {
    a: {
      1: {
        questions: [
          {
            fieldId: "1.1",
            review2: {
              reviewer2Decision: "rejected",
              reviewer2Message: "rejected by r1 and also rejected by r2",
            },
            clarification: { heiResponse: "I am Submitting as request " },
          },
          {
            fieldId: "1.2",
            review2: {
              reviewer2Decision: "rejected",
              reviewer2Message: "r1 comments updated rejected by r2",
            },
            clarification: { heiResponse: null },
          },
        ],
      },
      2: {
        questions: [
          {
            fieldId: "2.1",
            review2: {
              reviewer2Decision: "rejected",
              reviewer2Message: "rejected by r2 also",
            },
            clarification: { heiResponse: null },
          },
        ],
      },
    },
    b: {
      5: {
        questions: [
          {
            fieldId: "5.1",
            review2: {
              reviewer2Decision: "rejected",
              reviewer2Message: "rejected by r2 also",
            },
            clarification: { heiResponse: null },
          },
        ],
      },
    },
  };

  const renderGroup = (groupKey, groupData) => {
    return Object.entries(groupData).map(([sectionKey, sectionData]) => (
      <React.Fragment key={`${groupKey}-${sectionKey}`}>
        {/* Section Header */}
        <TableRow>
          <TableCell colSpan={5} style={{ backgroundColor: "#f5f5f5" }}>
            <Typography variant="subtitle1" fontWeight="bold">
              Group {groupKey.toUpperCase()} Section {sectionKey}
            </Typography>
          </TableCell>
        </TableRow>

        {/* Questions */}
        {sectionData.questions.map((q, idx) => (
          <TableRow key={q.fieldId}>
            <TableCell>{idx + 1}</TableCell>
            <TableCell>{q.fieldId}</TableCell>
            <TableCell>{q.review2.reviewer2Message}</TableCell>
            <TableCell>{q.clarification.heiResponse ?? "-"}</TableCell>
            <TableCell>
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  router.push({
                    pathname: "/isar/clarification",
                    query: { section: sectionKey, field: q?.fieldId },
                  });
                }}
              >
                View Field
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </React.Fragment>
    ));
  };

  return (
    <Grid container direction={"column"}>
      {/* <Grid item>
        <Typography variant="h5">
          {t("Clarifications requested by Reviewr")}
        </Typography>
      </Grid>

      <Grid item>
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>S.NO</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Updated At</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableCell>1</TableCell>
              <TableCell>createdAt</TableCell>
              <TableCell>updatedAt</TableCell>
              <TableCell align="center">
                <Box
                  sx={{
                    display: "flex",
                    gap: 1,
                    justifyContent: "center",
                  }}
                >
                  <Button variant="outlined" color="secondary" size="small">
                    {t("View_Summary")}
                  </Button>
                </Box>
              </TableCell>
            </TableBody>
          </Table>
        </TableContainer>
      </Grid> */}

      <Grid item>
        <Typography variant="h5" gutterBottom>
          {t("Clarification_Summary")}
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            {/* Table Head */}
            <TableHead>
              <TableRow>
                <TableCell style={{ width: "5%" }}>
                  <strong>Number</strong>
                </TableCell>
                <TableCell style={{ width: "20%" }}>
                  <strong>Field</strong>
                </TableCell>
                <TableCell style={{ width: "35%" }}>
                  <strong>Reviewer Message</strong>
                </TableCell>
                <TableCell style={{ width: "25%" }}>
                  <strong>HEI Response</strong>
                </TableCell>
                <TableCell style={{ width: "15%" }}>
                  <strong>Actions</strong>
                </TableCell>
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {Object.entries(heiSummaryData).map(([groupKey, groupData]) =>
                renderGroup(groupKey, groupData)
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
}

export default IsarSummaryTable;
