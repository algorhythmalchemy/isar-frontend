import { STATUS_CLARIFICATIONS } from "@/components/Clarification/clarificationConstants";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useAuth } from "@/context/AuthContext";
import {
  getIsarHeiStatus,
  getIsarHeiSummary,
  UpdateIsarHeiStatus,
} from "@/lib/axiosApiServices";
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
  const InstId = userInfo?.instituteId;
  const { notify } = useNotifier();
  const [globalStatus, setGlobalStatus] = useState(false);

  const getSummaryData = async () => {
    try {
      const res = await getIsarHeiSummary(userInfo?.instituteId);
      setHeiSummaryData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const FinalDataHeiUpdate = async () => {
    const payload = {
      status: "hei-clarification-inprogress",
    };
    try {
      const res = await UpdateIsarHeiStatus(InstId, payload, "hei");
    } catch (error) {
      console.error(error);
    }
  };

  const getGlobalStatus = async () => {
    try {
      const res = await getIsarHeiStatus(InstId);
      if (res?.data?.status == "hei-clarification-pending") {
        FinalDataHeiUpdate();
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getSummaryData();
    getGlobalStatus();
  }, []);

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
