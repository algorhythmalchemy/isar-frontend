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
} from "@mui/material";
import { setLoader } from "@/store/uiHelperSlice";
import { createClarification } from "@/lib/axiosApiServices";
import { useDispatch, useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  STATUS_CLARIFICATIONS,
  STATUS_INSTITUTE,
} from "@/components/Clarification/clarificationConstants";

const ClarificationTable = ({
  data = [],
  onClarify = () => {},
  onView = () => {},
  onReopen = () => {},
  onSubmitted = () => {},
  onReview = () => {},
  getInitData = () => {},
}) => {
  const [isCreatedRequired, setIsCreatedRequired] = useState(false);
  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );

  useEffect(() => {
    if (!Array.isArray(data)) return;

    const hasCreated = data.some(
      (item) => item.status === STATUS_CLARIFICATIONS?.CREATE
    );
    const hasRequired = data.some(
      (item) => item.status === STATUS_CLARIFICATIONS?.REQUIRED
    );
    const hasSubmitted = data.some(
      (item) => item.status === STATUS_CLARIFICATIONS?.SUBMITTED
    );
    const hasClosed = data.some(
      (item) => item.status === STATUS_CLARIFICATIONS?.CLOSED
    );
    setIsCreatedRequired(
      !hasCreated && !hasRequired && !hasSubmitted && hasClosed
    );
  }, [data]);

  const handleCreateClarification = () => {
    if (institutionData) {
      dispatch(setLoader(true));

      createClarification(
        institutionData?.instituteId,
        institutionData?.instituteType
      )
        .then((res) => {
          if (res) {
            notify({
              message: ` ${res?.message}`,
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });

            if (res?.data) {
              getInitData();
            }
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
          if (err?.response?.data?.description) {
            notify({
              message: ` ${err?.response?.data?.description}`,
              variant: "info",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
          }
        })
        .finally(() => {
          dispatch(setLoader(false));
        });
    }
  };

  const renderActionButton = (row) => {
    switch (row.status) {
      case STATUS_CLARIFICATIONS?.CREATE:
        return (
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={() => onClarify(row)}
          >
            Clarify
          </Button>
        );
      case STATUS_CLARIFICATIONS?.CLOSED:
        return (
          <Button
            variant="outlined"
            color="info"
            size="small"
            onClick={() => onView(row)}
          >
            View
          </Button>
        );
      case STATUS_CLARIFICATIONS?.SUBMITTED:
        return (
          <Button
            variant="contained"
            color="info"
            size="small"
            onClick={() => onReview(row)}
          >
            Review
          </Button>
        );
      case STATUS_CLARIFICATIONS?.REVIEW:
        return (
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => onReopen(row)}
          >
            RE-CHECK
          </Button>
        );
      case STATUS_CLARIFICATIONS?.REQUIRED:
        return (
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => onSubmitted(row)}
          >
            Submited
          </Button>
        );
      default:
        return <Typography variant="body2">-NA—</Typography>;
    }
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>
              <strong>No.</strong>
            </TableCell>
            <TableCell>
              <strong>Status</strong>
            </TableCell>
            <TableCell>
              <strong>Created At</strong>
            </TableCell>
            <TableCell>
              <strong>Updated At</strong>
            </TableCell>
            <TableCell>
              <strong>Actions</strong>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.length > 0 &&
            data.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.number}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.createdAt}</TableCell>
                <TableCell>{row.updatedAt}</TableCell>
                <TableCell>{renderActionButton(row)}</TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
      {data?.length < 3 &&
        institutionData?.status !== STATUS_INSTITUTE?.COMPLETED && (
          <Box>
            {isCreatedRequired && (
              <Box display={"flex"} justifyContent={"center"} my={2}>
                <Button
                  variant="contained"
                  onClick={handleCreateClarification}
                  color="warning"
                  sx={{ textTransform: "capitalize" }}
                >
                  Start Clarification
                </Button>
              </Box>
            )}
          </Box>
        )}
      {institutionData?.status === STATUS_INSTITUTE?.COMPLETED && (
        <Box display={"flex"} justifyContent={"center"} my={2}>
          <Typography color="success">
            Clarification is &quot;{institutionData?.status}&quot;
          </Typography>
        </Box>
      )}
    </TableContainer>
  );
};

export default ClarificationTable;
