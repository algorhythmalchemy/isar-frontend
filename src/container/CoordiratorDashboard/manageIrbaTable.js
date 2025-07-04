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

const ManageIrbaTable = () => {
  const { userInfo } = useAuth();
  const [institutesData, setInstitutesData] = useState(null);
  const { notify } = useNotifier();
  const dispatch = useDispatch();

  const router = useRouter();

  const handleView = (institution) => {
    console.log("institution", institution);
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
        notify({ message: "Warning: Check your inputs.", variant: "warning" });
        break;
    }
  };

  const handleAction = (data, type) => {
    console.log("💵 this is the type", type);
    dispatch(setLoader(true));

    statusForAssignedInstitutes(data?.instituteId, type)
      .then((res) => {
        notify({
          message: `Success ${type} for ${data?.name}`,
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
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
  };

  useEffect(() => {
    if (userInfo?.subId) {
      dispatch(setLoader(true));
      dispatch(clearClarificationData());
      dispatch(clearIrbainstitutionData());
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
                        variant="outlined"
                        size="small"
                        color="info"
                        fullWidth
                        onClick={() => {
                          handleView(institution);
                        }}
                      >
                        Review
                      </Button>
                    </Grid>
                    <Grid size={"auto"}>
                      <Button
                        variant="contained"
                        size="small"
                        color="success"
                        onClick={() => {
                          handleAction(institution, "Accept");
                        }}
                      >
                        Accept
                      </Button>
                    </Grid>
                    <Grid size="auto">
                      <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={() => {
                          handleAction(institution, "Reject");
                        }}
                      >
                        Reject
                      </Button>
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
