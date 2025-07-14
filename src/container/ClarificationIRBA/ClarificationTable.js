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
  tableCellClasses,
  styled,
} from "@mui/material";
import { setLoader } from "@/store/uiHelperSlice";
import { createClarification } from "@/lib/axiosApiServices";
import { useDispatch, useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  STATUS_CLARIFICATIONS,
  STATUS_INSTITUTE,
} from "@/components/Clarification/clarificationConstants";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const ClarificationTable = ({
  data = [],
  onClarify = () => {},
  onView = () => {},
  onViewSummary = () => {},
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
    let primaryButton;

    switch (row.status) {
      case STATUS_CLARIFICATIONS?.CREATE:
        primaryButton = (
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={() => onClarify(row)}
          >
            Clarify
          </Button>
        );
        break;
      case STATUS_CLARIFICATIONS?.CLOSED:
        primaryButton = (
          <Button
            variant="outlined"
            color="info"
            size="small"
            onClick={() => onView(row)}
          >
            View
          </Button>
        );
        break;
      case STATUS_CLARIFICATIONS?.SUBMITTED:
        primaryButton = (
          <Button
            variant="contained"
            color="info"
            size="small"
            onClick={() => onReview(row)}
          >
            Review
          </Button>
        );
        break;
      case STATUS_CLARIFICATIONS?.REVIEW:
        primaryButton = (
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => onReopen(row)}
          >
            RE-CHECK
          </Button>
        );
        break;
      case STATUS_CLARIFICATIONS?.REQUIRED:
        primaryButton = (
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => onSubmitted(row)}
          >
            Submited
          </Button>
        );
        break;
      default:
        primaryButton = <Typography variant="body2">-NA—</Typography>;
        break;
    }

    return (
      <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
        {primaryButton}
        {/* Show summary button for all statuses except a new one */}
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

  // const renderActionButton = (row) => {
  //   switch (row.status) {
  //     case STATUS_CLARIFICATIONS?.CREATE:
  //       return (
  //         <Button
  //           variant="contained"
  //           color="primary"
  //           size="small"
  //           onClick={() => onClarify(row)}
  //         >
  //           Clarify
  //         </Button>
  //       );
  //     case STATUS_CLARIFICATIONS?.CLOSED:
  //       return (
  //         <Button
  //           variant="outlined"
  //           color="info"
  //           size="small"
  //           onClick={() => onView(row)}
  //         >
  //           View
  //         </Button>
  //       );
  //     case STATUS_CLARIFICATIONS?.SUBMITTED:
  //       return (
  //         <Button
  //           variant="contained"
  //           color="info"
  //           size="small"
  //           onClick={() => onReview(row)}
  //         >
  //           Review
  //         </Button>
  //       );
  //     case STATUS_CLARIFICATIONS?.REVIEW:
  //       return (
  //         <Button
  //           variant="contained"
  //           color="success"
  //           size="small"
  //           onClick={() => onReopen(row)}
  //         >
  //           RE-CHECK
  //         </Button>
  //       );
  //     case STATUS_CLARIFICATIONS?.REQUIRED:
  //       return (
  //         <Button
  //           variant="contained"
  //           color="success"
  //           size="small"
  //           onClick={() => onSubmitted(row)}
  //         >
  //           Submited
  //         </Button>
  //       );
  //     default:
  //       return <Typography variant="body2">-NA—</Typography>;
  //   }
  // };

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <StyledTableCell>
              <strong>No.</strong>
            </StyledTableCell>
            <StyledTableCell>
              <strong>Status</strong>
            </StyledTableCell>
            <StyledTableCell>
              <strong>Created At</strong>
            </StyledTableCell>
            <StyledTableCell>
              <strong>Updated At</strong>
            </StyledTableCell>
            <StyledTableCell>
              <strong>Actions</strong>
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.length > 0 &&
            data.map((row) => (
              <StyledTableRow key={row.id}>
                <StyledTableCell>{row.number}</StyledTableCell>
                <StyledTableCell>{row.status}</StyledTableCell>
                <StyledTableCell>{row.createdAt}</StyledTableCell>
                <StyledTableCell>{row.updatedAt}</StyledTableCell>
                <StyledTableCell>{renderActionButton(row)}</StyledTableCell>
              </StyledTableRow>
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
