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
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setLoader } from "@/store/uiHelperSlice";
import {
  getAllClarification,
  getClarificationStepAll,
  getInstituteDetails,
  getSummaryData,
} from "@/lib/axiosApiServices";
import { useRouter } from "next/router";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useAuth } from "@/context/AuthContext";
import {
  getClarificationStatusLabel,
  STATUS_CLARIFICATIONS,
} from "@/components/Clarification/clarificationConstants";
import SummaryTableHEI from "./SummaryTableHEI";
import UniversityEditPages from "./RegistrationsUniversity/UniversityEditPages";

const ClarificationTableHei = () => {
  const [summaryData, setSummaryData] = useState({});
  const dispatch = useDispatch();
  const [clarificationHistData, setClarificationHistData] = useState([]);
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const [clarificationTableId, setClarificationTableId] = useState("");
  const [previewData, setPreviewData] = useState(null);
  const [editPagesEnable, setEditPagesEnable] = useState(false);

  const userRegId = userInfo?.family_name;

  const institutionData = userInfo?.instituteId;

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
      const res = await getSummaryData(clarificationId);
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
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            err ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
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
        <Typography variant="h5">Clarification Table</Typography>
      </Grid>

      {clarificationHistData.length !== 0 ? (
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
                {clarificationHistData?.data?.map((row, idx) => (
                  <TableRow key={idx} hover>
                    <TableCell>
                      {getClarificationStatusLabel(row.status)}
                    </TableCell>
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
                        {row.status == STATUS_CLARIFICATIONS?.CREATE ||
                        row?.status == STATUS_CLARIFICATIONS?.REQUIRED ? (
                          <Button
                            variant="outlined"
                            color="secondary"
                            size="small"
                            onClick={() => {
                              getClarificationStepAllData(row?.id);
                              setEditPagesEnable(false);
                            }}
                          >
                            View Summary
                          </Button>
                        ) : (
                          <Button
                            variant="outlined"
                            color="secondary"
                            size="small"
                            disabled={true}
                          >
                            Closed
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
                {clarificationHistData?.data?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      No Clarification data available
                    </TableCell>
                  </TableRow>
                )}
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

      {summaryData && Object.keys(summaryData).length > 0 && (
        <Grid item>
          <SummaryTableHEI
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
