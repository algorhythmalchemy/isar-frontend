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

const ClarificationTableHei = ({
  data = [],
  onClarify = () => {},
  onView = () => {},
  onReopen = () => {},
}) => {
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );
  const dispatch = useDispatch();
  const [clarificationHistData, setClarificationHistData] = useState(null);
  const router = useRouter();
  const { notify } = useNotifier();

  const getInitData = () => {
    getAllClarification(institutionData?.instituteId)
      .then((res) => {
        if (res) {
          setClarificationHistData(res);
          console.log(res, "res data");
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
    getInitData();
  }, []);

  return (
    <Grid container direction={"column"}>
      <Grid item>
        <Typography variant="h5">Clarification Table</Typography>
      </Grid>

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
                  <TableCell>{row.status}</TableCell>
                  <TableCell>
                    {new Date(row.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    {new Date(row.updatedAt).toLocaleString()}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() =>
                        router.push({
                          pathname: "/maincontent",
                          query: { clarificationId: row?.id },
                        })
                      }
                      disabled={
                        row?.status == "clarification_closed" ? true : false
                      }
                    >
                      {row?.status == "clarification_closed"
                        ? "closed"
                        : "Opean"}
                    </Button>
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
    </Grid>
  );
};

export default ClarificationTableHei;
