"use client";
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
  Grid,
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
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Sr No</TableCell>
            <TableCell>ASHIE ID</TableCell>
            <TableCell>Institute Name</TableCell>
            <TableCell>Institute Type</TableCell>
            <TableCell>Due Date</TableCell>
            <TableCell>Assign Date</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {institutesData &&
            institutesData?.data?.length > 0 &&
            institutesData?.data.map((institution, index) => (
              <TableRow key={institution.instituteId}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{institution.aisheId}</TableCell>
                <TableCell>{institution.name}</TableCell>
                <TableCell>{institution.instituteType}</TableCell>
                <TableCell>
                  {dayjs(institution.assigned_date).format(
                    "DD/MM/YYYY, hh:mm A"
                  )}
                </TableCell>
                <TableCell>
                  {dayjs(institution.due_date).format("DD/MM/YYYY, hh:mm A")}
                </TableCell>
                <TableCell>{institution.status}</TableCell>
                <TableCell>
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
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ManageIrbaTable;
