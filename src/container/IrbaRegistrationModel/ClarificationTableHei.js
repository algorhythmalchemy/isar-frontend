import React, { useEffect, useState } from "react";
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
import { getAllClarification } from "@/lib/axiosApiServices";
import { useRouter } from "next/router";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useAuth } from "@/context/AuthContext";
import { STATUS_CLARIFICATIONS } from "@/components/Clarification/clarificationConstants";

const ClarificationTableHei = ({
  data = [],
  onClarify = () => {},
  onView = () => {},
  onReopen = () => {},
  onViewSummary = () => {},
}) => {
  const dispatch = useDispatch();
  const [clarificationHistData, setClarificationHistData] = useState([]);
  const router = useRouter();
  const { notify } = useNotifier();
  const { userInfo } = useAuth();

  const userRegId = userInfo?.family_name;

  const getInitData = () => {
    if (!userRegId) return;
    dispatch(setLoader(true));
    getAllClarification(userRegId)
      .then((res) => {
        if (res) {
          setClarificationHistData(res);
          console.log(res, "res data");
        }
      })
      .catch((err) => {
        console.log(err, "error item");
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
    console.log(userRegId, "userRegId");
    if (userRegId !== undefined) {
      getInitData();
    }
  }, []);

  const renderActionButtons = (row) => {
    let primaryButton;

    // Logic for the main action button ("Open", "Submitted", etc.)
    const isActionable =
      row?.status === STATUS_CLARIFICATIONS?.CREATE ||
      row?.status === STATUS_CLARIFICATIONS?.REQUIRED;

    let buttonText = "Closed";
    if (isActionable) {
      buttonText = "Open";
    } else if (row?.status === STATUS_CLARIFICATIONS?.SUBMITTED) {
      buttonText = "Submitted";
    }

    primaryButton = (
      <Button
        variant="contained"
        color="primary"
        size="small"
        onClick={() =>
          router.push({
            pathname: "/maincontent",
            query: { clarificationId: row?.id },
          })
        }
        disabled={!isActionable}
      >
        {buttonText}
      </Button>
    );

    return (
      // Use Box for easy layout and spacing, just like in the first example
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        {primaryButton}

        {/* --- THIS IS THE KEY PART --- */}
        {/* Show "View Summary" button for all statuses except a new one */}
        {row.status !== STATUS_CLARIFICATIONS?.CREATE && (
          <Button
            variant="outlined"
            color="secondary"
            size="small"
            onClick={() => onViewSummary(row)}
          >
            View Summary
          </Button>
        )}
      </Box>
    );
  };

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
                    <TableCell>{row.status.split("_").join(" ")}</TableCell>
                    <TableCell>{row.createdAt}</TableCell>
                    <TableCell>{row.updatedAt}</TableCell>
                    <TableCell align="center">
                      {renderActionButtons(row)}
                      {/* <Button
                        variant="contained"
                        size="small"
                        onClick={() =>
                          router.push({
                            pathname: "/maincontent",
                            query: { clarificationId: row?.id },
                          })
                        }
                        disabled={
                          row?.status == STATUS_CLARIFICATIONS?.CREATE ||
                          row?.status == STATUS_CLARIFICATIONS?.REQUIRED
                            ? false
                            : true
                        }
                      >
                        {row?.status == STATUS_CLARIFICATIONS?.CREATE ||
                        row?.status == STATUS_CLARIFICATIONS?.REQUIRED
                          ? "open"
                          : row?.status == STATUS_CLARIFICATIONS?.SUBMITTED
                          ? "submitted"
                          : "closed"}
                      </Button> */}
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
    </Grid>
  );
};

export default ClarificationTableHei;
