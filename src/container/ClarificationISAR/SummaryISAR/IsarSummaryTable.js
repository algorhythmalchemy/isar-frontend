import { STATUS_CLARIFICATIONS } from "@/components/Clarification/clarificationConstants";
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
import React, { useState } from "react";
import { useTranslation } from "react-i18next";

function IsarSummaryTable() {
  const [clarificationHistData, setClarificationHistData] = useState([]);
  const { t } = useTranslation();

  return (
    <Grid container direction={"column"}>
      <Grid item>
        <Typography variant="h5">
          {t("Clarifications requested by Coordinator")}
        </Typography>
      </Grid>

      {clarificationHistData.length !== 0 ? (
        <Grid item>
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{t("Status")}</TableCell>
                  <TableCell>{t("Created_At")}</TableCell>
                  <TableCell>{t("Updated_At")}</TableCell>
                  <TableCell align="center">{t("Actions")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(() => {
                  const filtered =
                    clarificationHistData?.data?.filter(
                      (row) =>
                        row.status === STATUS_CLARIFICATIONS?.REQUIRED ||
                        row.status === STATUS_CLARIFICATIONS?.SUBMITTED ||
                        row.status === STATUS_CLARIFICATIONS?.CLOSED
                    ) ?? [];

                  if (filtered.length > 0) {
                    return filtered.map((row, idx) => (
                      <TableRow key={idx} hover>
                        <TableCell></TableCell>
                        <TableCell>{row.createdAt}</TableCell>
                        <TableCell>{row.updatedAt}</TableCell>
                        <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              gap: 1,
                              justifyContent: "center",
                            }}
                          >
                            <Button
                              variant="outlined"
                              color="secondary"
                              size="small"
                            >
                              {t("View_Summary")}
                            </Button>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ));
                  } else {
                    return (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          No clarification required
                        </TableCell>
                      </TableRow>
                    );
                  }
                })()}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      ) : (
        <Grid item>
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Status</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell>Updated At</TableCell>
                  <TableCell align="center">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No Clarification data available
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      )}
    </Grid>
  );
}

export default IsarSummaryTable;
