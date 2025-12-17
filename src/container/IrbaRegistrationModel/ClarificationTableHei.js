import React, { useEffect, useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Box,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setLoader } from "@/store/uiHelperSlice";
import {
  getAllClarification,
  getInstituteDetails,
  getSummaryData,
  requestextendDateForClarification,
} from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useAuth } from "@/context/AuthContext";
import {
  getClarificationStatusLabel,
  STATUS_CLARIFICATIONS,
} from "@/components/Clarification/clarificationConstants";
import SummaryTableHEI from "./SummaryTableHEI";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
const ClarificationTableHei = () => {
  const [summaryData, setSummaryData] = useState({});
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [clarificationHistData, setClarificationHistData] = useState([]);
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const [clarificationTableId, setClarificationTableId] = useState("");
  const [previewData, setPreviewData] = useState(null);
  const [editPagesEnable, setEditPagesEnable] = useState(false);
  const userRegId = userInfo?.family_name;
  const institutionData = userInfo?.instituteId;
  const [statusHei, setStatusHei] = useState("");
  const [isExtendModalOpen, setIsExtendModalOpen] = useState(false);
  const [extensionMessage, setExtensionMessage] = useState("");
  const [selectedClarificationId, setSelectedClarificationId] = useState(null);

  useEffect(() => {
    if (institutionData) {
      dispatch(setLoader(true));
      getInstituteDetails(institutionData)
        .then((res) => {
          if (res) {
            setPreviewData(res);
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
              err ||
              "An unexpected server error occurred."
            }`,
            variant: "error",
            anchorOrigin: {
              vertical: "bottom",
              horizontal: "center",
            },
          });
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    }
  }, [institutionData]);

  const getClarificationStepAllData = async (clarificationId) => {
    setClarificationTableId(clarificationId);
    try {
      const res = await getSummaryData(clarificationId, institutionData);
      setSummaryData(res);
    } catch (error) {
      console.error(error);
    }
  };

  const getInitData = () => {
    if (!userRegId) return;
    dispatch(setLoader(true));
    getAllClarification(userRegId)
      .then((res) => {
        if (res) {
          setClarificationHistData(res);
        }
      })
      .catch((err) => {
        setClarificationHistData([]);
        // notify({
        //   message: ` ${
        //     err?.response?.data?.message ||
        //     err?.message ||
        //     err ||
        //     "An unexpected server error occurred."
        //   }`,
        //   variant: "error",
        //   anchorOrigin: {
        //     vertical: "top",
        //     horizontal: "center",
        //   },
        // });
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  useEffect(() => {
    if (userRegId !== undefined) {
      getInitData();
    }
  }, []);

  return (
    <Grid container direction={"column"}>
      <Grid item>
        <Typography variant="h5">
          {t("Clarifications requested by Coordinator")}
        </Typography>
      </Grid>

      {clarificationHistData.length !== 0 ? (
        <Grid item>
          <TableContainer
            sx={{
              mt: 2,
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{ backgroundColor: "#EBEAEA", color: "#606060" }}
                  >
                    {t("Status")}
                  </TableCell>
                  <TableCell
                    sx={{ backgroundColor: "#EBEAEA", color: "#606060" }}
                  >
                    {t("Created_At")}
                  </TableCell>
                  <TableCell
                    sx={{ backgroundColor: "#EBEAEA", color: "#606060" }}
                  >
                    {t("Updated_At")}
                  </TableCell>
                  <TableCell
                    sx={{ backgroundColor: "#EBEAEA", color: "#606060" }}
                  >
                    {t("Due Date")}
                  </TableCell>
                  <TableCell
                    sx={{ backgroundColor: "#EBEAEA", color: "#606060" }}
                    align="center"
                  >
                    {t("Actions")}
                  </TableCell>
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
                      <TableRow sx={{ bgcolor: "#fff" }} key={idx} hover>
                        <TableCell>
                          {row?.status === STATUS_CLARIFICATIONS?.REQUIRED
                            ? "Clarification Requested"
                            : getClarificationStatusLabel(row.status)}
                        </TableCell>
                        <TableCell>{row.createdAt}</TableCell>
                        <TableCell>{row.updatedAt}</TableCell>
                        <TableCell>
                          {dayjs(row.dueDateData.dueDate).format("DD/MM/YYYY")}(
                          {row.dueDateData.timeLeftMessage})
                        </TableCell>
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
                              size="medium"
                              sx={{ borderRadius: 2 }}
                              onClick={() => {
                                getClarificationStepAllData(row.id);
                                setEditPagesEnable(false);
                                setStatusHei(row.status);
                              }}
                            >
                              {t("View_Summary")}
                            </Button>

                            {row.dueDateData?.isDueDateExpired &&
                              row.status ===
                                STATUS_CLARIFICATIONS?.REQUIRED && (
                                <Button
                                  variant="outlined"
                                  color="secondary"
                                  size="medium"
                                  sx={{ borderRadius: 2 }}
                                  onClick={() => {
                                    setSelectedClarificationId(row.id);
                                    setIsExtendModalOpen(true);
                                    setExtensionMessage("");
                                  }}
                                >
                                  {t("Extend Date")}
                                </Button>
                              )}
                          </Box>
                        </TableCell>
                      </TableRow>
                    ));
                  } else {
                    return (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          {t("No clarification required")}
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
                  <TableCell>{t("Status")}</TableCell>
                  <TableCell>{t("Created_At")}</TableCell>
                  <TableCell>{t("Updated_At")}</TableCell>
                  <TableCell align="center">{t("Actions")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    {t("No Clarification data available")}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      )}

      <Dialog
        open={isExtendModalOpen}
        onClose={() => setIsExtendModalOpen(false)}
      >
        <DialogTitle>{t("Request Date Extension")}</DialogTitle>
        <DialogContent>
          <TextField
            label={t("Extension Message")}
            fullWidth
            multiline
            rows={4}
            value={extensionMessage}
            onChange={(e) => setExtensionMessage(e.target.value)}
            error={!extensionMessage.trim()}
            helperText={
              !extensionMessage.trim()
                ? t("Extension message is required.")
                : " "
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsExtendModalOpen(false)}>
            {t("Cancel")}
          </Button>
          <Button
            variant="contained"
            disabled={!extensionMessage.trim()}
            onClick={async () => {
              try {
                if (!extensionMessage.trim()) {
                  notify({
                    message: t("Extension message is required."),
                    variant: "warning",
                  });
                  return;
                }

                dispatch(setLoader(true));

                await requestextendDateForClarification(
                  institutionData,
                  selectedClarificationId,
                  { extensionMessage }
                );

                notify({
                  message: t("Extension request submitted successfully."),
                  variant: "success",
                });

                setIsExtendModalOpen(false);
                setExtensionMessage("");
                getInitData(); // Refresh table
              } catch (error) {
                notify({
                  message:
                    error?.response?.data?.message ||
                    error?.message ||
                    "An error occurred.",
                  variant: "error",
                });
              } finally {
                dispatch(setLoader(false));
              }
            }}
          >
            {t("Submit")}
          </Button>
        </DialogActions>
      </Dialog>

      {summaryData && Object.keys(summaryData).length > 0 && (
        <Grid item xs={12} mt={5}>
          <SummaryTableHEI
            status={statusHei}
            summaryData={summaryData}
            clarificationId={clarificationTableId}
            previewData={previewData}
            editPagesEnable={editPagesEnable}
            setEnableData={setEditPagesEnable}
          />
        </Grid>
      )}
    </Grid>
  );
};

export default ClarificationTableHei;
