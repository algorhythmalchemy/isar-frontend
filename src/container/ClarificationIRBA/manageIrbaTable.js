"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Grid,
  styled,
  tableCellClasses,
  TableCell,
} from "@mui/material";
import dayjs from "dayjs";
import { useRouter } from "next/router";
import routes from "@/utils/routes";
import { useAuth } from "@/context/AuthContext";
import { useDispatch } from "react-redux";
import {
  getAssignedInstitutes,
  statusForAssignedInstitutes,
} from "@/lib/axiosApiServices";
import { setLoader } from "@/store/uiHelperSlice";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  clearClarificationData,
  clearIrbainstitutionData,
  setIrbainstitutionData,
} from "@/store/irbaClarificationSlice";
import { STATUS_INSTITUTE } from "@/components/Clarification/clarificationConstants";
import InstitutionActionButtons from "./InstitutionActionButtons";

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

const ManageIrbaTable = () => {
  const { userInfo } = useAuth();
  const [institutesData, setInstitutesData] = useState(null);
  const { notify } = useNotifier();
  const dispatch = useDispatch();

  const router = useRouter();

  const handleView = (institution) => {
    const payload = {
      rejectionMessage: "",
    };

    function routingCheck() {
      switch (institution?.instituteType) {
        case "College":
          dispatch(setIrbainstitutionData(institution));
          router.push(routes?.COORDINATOR_CLARIFICATION_COLLEGE);

          break;
        case "University":
          dispatch(setIrbainstitutionData(institution));
          router.push(routes?.COORDINATOR_CLARIFICATION_UNIVERSITY);

          break;
        default:
          notify({
            message: "Warning: Check your inputs.",
            variant: "warning",
          });
          break;
      }
    }

    if (institution?.status === STATUS_INSTITUTE?.ASSIGNED) {
      statusForAssignedInstitutes(
        institution?.instituteId,
        STATUS_INSTITUTE?.REVIEW,
        payload
      )
        .then((res) => {
          if (res) {
            routingCheck();
            notify({
              message: `${res?.message}`,
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
            initFetch();
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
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
    } else {
      routingCheck();
    }
  };

  const handleAction = (data, type, message) => {
    dispatch(setLoader(true));
    const payload = {
      rejectionMessage: message || "",
    };
    if (data?.status === STATUS_INSTITUTE?.INPROGRESS) {
      statusForAssignedInstitutes(data?.instituteId, type, payload)
        .then((res) => {
          if (res) {
            notify({
              message: `${res?.message}`,
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
            initFetch();
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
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
    }
  };

  const initFetch = () => {
    getAssignedInstitutes(userInfo?.subId)
      .then((res) => {
        if (res) {
          setInstitutesData(res);
        }
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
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
  };

  useEffect(() => {
    if (userInfo?.subId) {
      dispatch(setLoader(true));
      dispatch(clearClarificationData());
      dispatch(clearIrbainstitutionData());
      initFetch();
    }
  }, [userInfo]);

  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <StyledTableCell>Sr No</StyledTableCell>
            <StyledTableCell>ASHIE ID</StyledTableCell>
            <StyledTableCell>Institute Name</StyledTableCell>
            <StyledTableCell>Institute Type</StyledTableCell>
            <StyledTableCell>Assign Date</StyledTableCell>
            <StyledTableCell>Due Date</StyledTableCell>
            <StyledTableCell>Status</StyledTableCell>
            <StyledTableCell>Action</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {institutesData &&
            institutesData?.data?.length > 0 &&
            institutesData?.data.map((institution, index) => (
              <StyledTableRow key={institution.instituteId}>
                <StyledTableCell>{index + 1}</StyledTableCell>
                <StyledTableCell>{institution.aisheId}</StyledTableCell>
                <StyledTableCell>{institution.name}</StyledTableCell>
                <StyledTableCell>{institution.instituteType}</StyledTableCell>
                <StyledTableCell>
                  {dayjs(institution.assigned_date).format(
                    "DD/MM/YYYY, hh:mm A"
                  )}
                </StyledTableCell>
                <StyledTableCell>
                  {dayjs(institution.due_date).format("DD/MM/YYYY, hh:mm A")}
                </StyledTableCell>
                <StyledTableCell>{institution.status}</StyledTableCell>
                <StyledTableCell>
                  <Grid container spacing={1}>
                    <Grid size={12}>
                      <Button
                        variant={
                          institution.status !== STATUS_INSTITUTE?.ASSIGNED
                            ? "contained"
                            : "outlined"
                        }
                        size="small"
                        color={
                          institution.status === STATUS_INSTITUTE?.ASSIGNED
                            ? "info"
                            : institution.status ===
                              STATUS_INSTITUTE?.INPROGRESS
                            ? "warning"
                            : "success"
                        }
                        onClick={() => {
                          handleView(institution);
                        }}
                      >
                        {institution.status === STATUS_INSTITUTE?.ASSIGNED
                          ? "Review"
                          : institution.status === STATUS_INSTITUTE?.INPROGRESS
                          ? "Check"
                          : "View"}
                      </Button>
                    </Grid>
                    <Grid size={12}>
                      <InstitutionActionButtons
                        institution={institution}
                        handleAction={handleAction}
                      />
                    </Grid>
                  </Grid>
                </StyledTableCell>
              </StyledTableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ManageIrbaTable;
